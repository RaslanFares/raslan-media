import {
  SITE_HOST,
  SITE_URL,
  getGoogleAccessToken,
  parseServiceAccountEnv
} from "./config.mjs";

export async function submitUrlsToGoogleIndexing(urls, updateType = "URL_UPDATED") {
  if (!urls || !urls.length) return [];
  const sa = parseServiceAccountEnv(process.env.GOOGLE_INDEXING_SA_JSON);
  if (!sa) {
    return urls.map(url => ({
      url,
      status: 0,
      success: false,
      error: "GOOGLE_INDEXING_SA_JSON environment variable is not configured"
    }));
  }

  const results = [];
  try {
    const token = await getGoogleAccessToken(sa, "https://www.googleapis.com/auth/indexing");
    for (const url of urls) {
      try {
        const res = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ url, type: updateType })
        });
        const data = await res.json().catch(() => ({}));
        results.push({
          url,
          status: res.status,
          success: res.ok,
          response: data,
          error: res.ok ? null : (data?.error?.message || `HTTP ${res.status}`)
        });
      } catch (err) {
        results.push({ url, status: 0, success: false, error: err.message });
      }
    }
  } catch (err) {
    return urls.map(url => ({ url, status: 0, success: false, error: err.message }));
  }
  return results;
}

export async function submitUrlsToIndexNow(urls) {
  if (!urls || !urls.length) return [];
  const key = process.env.INDEXNOW_KEY || "cfc13fcc9bb4491f90f9e92ca98e42a5";
  const payload = JSON.stringify({
    host: SITE_HOST,
    key,
    keyLocation: `${SITE_URL}/${key}.txt`,
    urlList: urls
  });

  const endpoints = [
    { name: "IndexNow (Global)", url: "https://api.indexnow.org/indexnow" },
    { name: "Bing IndexNow (Direct)", url: "https://www.bing.com/indexnow" },
    { name: "Yandex IndexNow (Direct)", url: "https://yandex.com/indexnow" }
  ];

  const out = [];
  for (const ep of endpoints) {
    try {
      const res = await fetch(ep.url, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: payload
      });
      const text = await res.text().catch(() => "");
      out.push({
        service: ep.name,
        status: res.status,
        ok: res.status === 200 || res.status === 202,
        detail: res.status >= 400 ? text.slice(0, 200) : undefined
      });
    } catch (err) {
      out.push({ service: ep.name, status: 0, ok: false, error: err.message });
    }
  }
  return out;
}

export async function submitUrlsToBingWebmaster(urls) {
  if (!urls || !urls.length) return { ok: true, status: 200, submitted: 0 };
  const apiKey = process.env.BING_WEBMASTER_KEY;
  if (!apiKey) {
    return { ok: false, status: 0, submitted: 0, error: "BING_WEBMASTER_KEY missing" };
  }

  try {
    let dailyQuota = 100;
    try {
      const qRes = await fetch(
        `https://ssl.bing.com/webmaster/api.svc/json/GetUrlSubmissionQuota?siteUrl=${encodeURIComponent(SITE_URL + "/")}&apikey=${encodeURIComponent(apiKey)}`
      );
      if (qRes.ok) {
        const qData = await qRes.json();
        if (qData?.d?.DailyQuota !== undefined) {
          dailyQuota = qData.d.DailyQuota;
        }
      }
    } catch {}

    if (dailyQuota <= 0) {
      return {
        ok: false,
        status: 429,
        submitted: 0,
        quotaExceeded: true,
        error: "Bing Webmaster daily quota exhausted (0 remaining)"
      };
    }

    const batch = urls.slice(0, dailyQuota);
    const bRes = await fetch(
      `https://ssl.bing.com/webmaster/api.svc/json/SubmitUrlbatch?apikey=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ siteUrl: `${SITE_URL}/`, urlList: batch })
      }
    );
    const respText = await bRes.text().catch(() => "");
    return {
      ok: bRes.ok,
      status: bRes.status,
      submitted: bRes.ok ? batch.length : 0,
      detail: !bRes.ok ? respText.slice(0, 200) : undefined
    };
  } catch (err) {
    return { ok: false, status: 0, submitted: 0, error: err.message };
  }
}

export async function resolveYandexHost(token, userId, seoStore = null) {
  const configuredHostId = process.env.YANDEX_HOST_ID;
  if (configuredHostId) return configuredHostId;

  if (seoStore) {
    try {
      const cached = await seoStore.get("yandex-host-id", { type: "json" });
      if (cached?.host_id && cached?.verified) return cached.host_id;
    } catch {}
  }

  const headers = { Authorization: `OAuth ${token}`, "Content-Type": "application/json" };
  const listRes = await fetch(`https://api.webmaster.yandex.net/v4/user/${userId}/hosts`, { headers });
  const listData = await listRes.json().catch(() => ({}));
  const hosts = listData.hosts || [];

  let httpsHost = hosts.find(h => (h.ascii_host_url || "").startsWith(`https://${SITE_HOST}`));
  if (!httpsHost) {
    const addRes = await fetch(`https://api.webmaster.yandex.net/v4/user/${userId}/hosts`, {
      method: "POST",
      headers,
      body: JSON.stringify({ host_url: `${SITE_URL}/` })
    });
    const added = await addRes.json().catch(() => ({}));
    if (added.host_id) {
      httpsHost = { host_id: added.host_id, verified: false };
    } else {
      httpsHost = hosts.find(h => (h.ascii_host_url || "").includes(SITE_HOST));
    }
  }

  if (!httpsHost?.host_id) return null;

  if (!httpsHost.verified) {
    const verifyRes = await fetch(
      `https://api.webmaster.yandex.net/v4/user/${userId}/hosts/${encodeURIComponent(httpsHost.host_id)}/verification?verification_type=HTML_FILE`,
      { method: "POST", headers }
    );
    const vData = await verifyRes.json().catch(() => ({}));
    if (vData.verification_state === "VERIFIED") {
      httpsHost.verified = true;
    }
  }

  if (seoStore && httpsHost.host_id) {
    try {
      await seoStore.setJSON("yandex-host-id", {
        host_id: httpsHost.host_id,
        verified: Boolean(httpsHost.verified),
        updated_at: new Date().toISOString()
      });
    } catch {}
  }

  return httpsHost.host_id;
}

export async function submitUrlsToYandexWebmaster(urls, seoStore = null) {
  if (!urls || !urls.length) return [];
  const token = process.env.YANDEX_WEBMASTER_TOKEN;
  const userId = process.env.YANDEX_USER_ID;
  if (!token || !userId) {
    return [{ service: "Yandex Webmaster API", ok: false, status: 0, error: "YANDEX_WEBMASTER_TOKEN or YANDEX_USER_ID missing" }];
  }

  try {
    const hostId = await resolveYandexHost(token, userId, seoStore);
    if (!hostId) {
      return [{ service: "Yandex Webmaster API", ok: false, status: 0, error: "Could not resolve Yandex host_id" }];
    }

    const results = [];
    for (const url of urls.slice(0, 10)) {
      const res = await fetch(
        `https://api.webmaster.yandex.net/v4/user/${userId}/hosts/${encodeURIComponent(hostId)}/recrawl/queue`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `OAuth ${token}`
          },
          body: JSON.stringify({ url })
        }
      );
      const data = await res.json().catch(() => ({}));
      results.push({
        service: "Yandex Webmaster API",
        url,
        host_id: hostId,
        status: res.status,
        ok: res.ok || res.status === 201 || res.status === 202,
        error: res.ok || res.status === 201 || res.status === 202 ? null : (data?.error_message || `HTTP ${res.status}`)
      });
    }
    return results;
  } catch (err) {
    return [{ service: "Yandex Webmaster API", ok: false, status: 0, error: err.message }];
  }
}

export async function notifyAllSearchEngines(urls, seoStore = null, source = "cron") {
  const cleanUrls = [...new Set((urls || []).filter(Boolean))];
  if (!cleanUrls.length) return { urls: [], results: [], summary: {} };

  const [googleResults, indexNowResults, bingWmRes, yandexWmResults] = await Promise.all([
    submitUrlsToGoogleIndexing(cleanUrls, "URL_UPDATED"),
    submitUrlsToIndexNow(cleanUrls),
    submitUrlsToBingWebmaster(cleanUrls),
    submitUrlsToYandexWebmaster(cleanUrls, seoStore)
  ]);

  const results = [
    ...googleResults.map(r => ({
      service: "Google Indexing API",
      url: r.url,
      status: r.status,
      success: r.success,
      error: r.error || null
    })),
    ...indexNowResults.map(r => ({
      service: r.service,
      status: r.status,
      success: r.ok,
      error: r.error || r.detail || null
    })),
    {
      service: "Bing Webmaster API",
      status: bingWmRes.status,
      success: bingWmRes.ok,
      submitted: bingWmRes.submitted || 0,
      error: bingWmRes.error || bingWmRes.detail || null
    },
    ...yandexWmResults.map(r => ({
      service: r.service,
      url: r.url,
      status: r.status,
      success: r.ok,
      error: r.error || null
    }))
  ];

  if (seoStore) {
    try {
      let indexLog = (await seoStore.get("index-log", { type: "json" })) || [];
      indexLog.push({
        timestamp: new Date().toISOString(),
        urls: cleanUrls,
        results,
        services_count: results.length,
        successful: results.filter(r => r.success).length,
        success: results.some(r => r.success),
        source
      });
      if (indexLog.length > 100) indexLog = indexLog.slice(-100);
      await seoStore.setJSON("index-log", indexLog);
    } catch {}
  }

  return {
    urls: cleanUrls,
    results,
    summary: {
      google: {
        ok: googleResults.length > 0 && googleResults.every(r => r.success),
        codes: googleResults.map(r => r.status || "Err").join(", "),
        errors: googleResults.filter(r => !r.success).map(r => r.error).filter(Boolean)
      },
      indexNow: {
        ok: indexNowResults.some(r => r.ok),
        details: indexNowResults
      },
      bingWebmaster: bingWmRes,
      yandexWebmaster: {
        ok: yandexWmResults.length > 0 && yandexWmResults.every(r => r.ok),
        details: yandexWmResults
      }
    }
  };
}
