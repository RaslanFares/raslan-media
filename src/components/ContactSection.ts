import { STUDIO_CONFIG, UI_COPY, buildWhatsAppUrl } from '../data/content';
import type { Language } from '../types/cinematic';

interface ValidatedBrief {
  name: string;
  email: string;
  company: string;
  service: string;
  details: string;
}

export class ContactSectionController {
  private readonly formEl: HTMLFormElement | null;
  private readonly nameEl: HTMLInputElement | null;
  private readonly emailEl: HTMLInputElement | null;
  private readonly companyEl: HTMLInputElement | null;
  private readonly serviceEl: HTMLSelectElement | null;
  private readonly detailsEl: HTMLTextAreaElement | null;

  private readonly errNameEl: HTMLElement | null;
  private readonly errEmailEl: HTMLElement | null;
  private readonly errServiceEl: HTMLElement | null;
  private readonly errDetailsEl: HTMLElement | null;

  private readonly briefResultEl: HTMLElement | null;
  private readonly copyBriefBtn: HTMLButtonElement | null;
  private readonly downloadBriefBtn: HTMLButtonElement | null;
  private readonly channelLinksEl: HTMLElement | null;
  private readonly channelNoteEl: HTMLElement | null;

  private language: Language = 'en';
  private lastBrief: ValidatedBrief | null = null;

  constructor() {
    this.formEl = document.getElementById('contact-form') as HTMLFormElement | null;
    this.nameEl = document.getElementById('contact-name') as HTMLInputElement | null;
    this.emailEl = document.getElementById('contact-email') as HTMLInputElement | null;
    this.companyEl = document.getElementById('contact-company') as HTMLInputElement | null;
    this.serviceEl = document.getElementById('contact-service') as HTMLSelectElement | null;
    this.detailsEl = document.getElementById('contact-details') as HTMLTextAreaElement | null;

    this.errNameEl = document.getElementById('err-name');
    this.errEmailEl = document.getElementById('err-email');
    this.errServiceEl = document.getElementById('err-service');
    this.errDetailsEl = document.getElementById('err-details');

    this.briefResultEl = document.getElementById('brief-result');
    this.copyBriefBtn = document.getElementById('copy-brief-btn') as HTMLButtonElement | null;
    this.downloadBriefBtn = document.getElementById('download-brief-btn') as HTMLButtonElement | null;
    this.channelLinksEl = document.getElementById('configured-channel-links');
    this.channelNoteEl = document.getElementById('contact-channel-note');
  }

  public mount(): void {
    this.renderConfiguredChannels();
    this.applyQueryParams();

    this.formEl?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });

    this.copyBriefBtn?.addEventListener('click', () => {
      if (!this.lastBrief) return;
      const text = this.formatBriefText(this.lastBrief);
      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => {
            const span = this.copyBriefBtn?.querySelector('span');
            if (span) {
              span.textContent = UI_COPY.contactSection.channelsPanel.copiedBrief[this.language];
              window.setTimeout(() => {
                span.textContent = UI_COPY.contactSection.channelsPanel.copyBrief[this.language];
              }, 2600);
            }
          })
          .catch(() => undefined);
      }
    });

    this.downloadBriefBtn?.addEventListener('click', () => {
      if (!this.lastBrief) return;
      const text = this.formatBriefText(this.lastBrief);
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'raslan-media-production-brief.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  }

  private applyQueryParams(): void {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    const refParam = params.get('ref');
    if (serviceParam) {
      this.prefillService(serviceParam);
    }
    if (refParam) {
      this.prefillProjectNote(refParam);
    }
  }

  public setLanguage(lang: Language): void {
    this.language = lang;
    this.renderConfiguredChannels();
  }

  public prefillService(serviceName: string): void {
    if (!this.serviceEl) return;
    const match = Array.from(this.serviceEl.options).find(
      (opt) => opt.value.toLowerCase() === serviceName.toLowerCase() || opt.dataset.slug === serviceName
    );
    if (match) {
      this.serviceEl.value = match.value;
    }
  }

  public prefillProjectNote(projectTitle: string): void {
    if (!this.detailsEl) return;
    const prefix =
      this.language === 'ar'
        ? `مرجع مشروع مشابه: ${projectTitle}\n`
        : `Reference production: ${projectTitle}\n`;
    if (!this.detailsEl.value.includes(projectTitle)) {
      this.detailsEl.value = `${prefix}${this.detailsEl.value}`;
    }
  }

  private renderConfiguredChannels(): void {
    if (!this.channelLinksEl) return;
    this.channelLinksEl.innerHTML = '';

    if (this.channelNoteEl) {
      this.channelNoteEl.textContent = UI_COPY.contactSection.channelsPanel.unconfiguredHint[this.language];
    }

    if (STUDIO_CONFIG.whatsappNumber) {
      const waLink = document.createElement('a');
      waLink.className = 'btn-whatsapp';
      waLink.target = '_blank';
      waLink.rel = 'noopener noreferrer';
      waLink.href = buildWhatsAppUrl(
        this.language === 'ar'
          ? 'مرحباً رسلان ميديا، أود الاستفسار عن بدء إنتاج سينمائي جديد.'
          : 'Hello RASLAN MEDIA, I would like to discuss starting a new production project.'
      );
      waLink.textContent =
        this.language === 'ar'
          ? `استشارة فورية عبر واتساب (${STUDIO_CONFIG.whatsappDisplay})`
          : `WhatsApp (${STUDIO_CONFIG.whatsappDisplay})`;
      this.channelLinksEl.appendChild(waLink);
    }

    if (STUDIO_CONFIG.contactEmail) {
      const mailLink = document.createElement('a');
      mailLink.className = 'btn-prism';
      mailLink.href = `mailto:${STUDIO_CONFIG.contactEmail}`;
      mailLink.textContent =
        this.language === 'ar' ? `البريد الرسمي (${STUDIO_CONFIG.contactEmail})` : STUDIO_CONFIG.contactEmail;
      this.channelLinksEl.appendChild(mailLink);
    }
  }

  private handleSubmit(): void {
    const lang = this.language;
    const name = this.nameEl?.value.trim() ?? '';
    const email = this.emailEl?.value.trim() ?? '';
    const company = this.companyEl?.value.trim() ?? '';
    const service = this.serviceEl?.value.trim() ?? '';
    const details = this.detailsEl?.value.trim() ?? '';

    let valid = true;

    if (name.length < 2) {
      if (this.errNameEl) this.errNameEl.textContent = UI_COPY.contactSection.validation.nameRequired[lang];
      valid = false;
    } else if (this.errNameEl) {
      this.errNameEl.textContent = '';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (this.errEmailEl) this.errEmailEl.textContent = UI_COPY.contactSection.validation.emailInvalid[lang];
      valid = false;
    } else if (this.errEmailEl) {
      this.errEmailEl.textContent = '';
    }

    if (!service) {
      if (this.errServiceEl) this.errServiceEl.textContent = UI_COPY.contactSection.validation.serviceRequired[lang];
      valid = false;
    } else if (this.errServiceEl) {
      this.errServiceEl.textContent = '';
    }

    if (details.length < 15) {
      if (this.errDetailsEl) this.errDetailsEl.textContent = UI_COPY.contactSection.validation.detailsRequired[lang];
      valid = false;
    } else if (this.errDetailsEl) {
      this.errDetailsEl.textContent = '';
    }

    if (!valid) {
      if (this.briefResultEl) this.briefResultEl.hidden = true;
      return;
    }

    this.lastBrief = { name, email, company, service, details };

    if (this.briefResultEl) {
      this.briefResultEl.hidden = false;
      this.briefResultEl.querySelectorAll('[data-dynamic-send]').forEach((n) => n.remove());
      const actionsWrap = this.briefResultEl.querySelector('.brief-actions');
      const briefText = this.formatBriefText(this.lastBrief);

      if (actionsWrap && STUDIO_CONFIG.whatsappNumber) {
        const waBtn = document.createElement('a');
        waBtn.className = 'btn-whatsapp';
        waBtn.dataset.dynamicSend = 'whatsapp';
        waBtn.target = '_blank';
        waBtn.rel = 'noopener noreferrer';
        waBtn.href = buildWhatsAppUrl(briefText);
        waBtn.textContent = UI_COPY.contactSection.channelsPanel.sendViaWhatsApp[lang];
        actionsWrap.appendChild(waBtn);
      }

      if (actionsWrap && STUDIO_CONFIG.contactEmail) {
        const mailBtn = document.createElement('a');
        mailBtn.className = 'btn-prism';
        mailBtn.dataset.dynamicSend = 'email';
        mailBtn.href = `mailto:${STUDIO_CONFIG.contactEmail}?subject=${encodeURIComponent(
          `RASLAN MEDIA Brief — ${service}`
        )}&body=${encodeURIComponent(briefText)}`;
        mailBtn.textContent = UI_COPY.contactSection.channelsPanel.sendViaEmail[lang];
        actionsWrap.appendChild(mailBtn);
      }
    }
  }

  private formatBriefText(brief: ValidatedBrief): string {
    return [
      '=== RASLAN MEDIA — PRODUCTION BRIEF ===',
      `Domain: ${STUDIO_CONFIG.domain}`,
      `Name: ${brief.name}`,
      `Email: ${brief.email}`,
      `Company / Brand: ${brief.company || 'Not specified'}`,
      `Service Required: ${brief.service}`,
      '',
      'Project Details:',
      brief.details,
      '========================================'
    ].join('\n');
  }
}
