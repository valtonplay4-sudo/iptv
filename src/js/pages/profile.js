// Perfil Page & Working Sub-Views (Meu Perfil, Plano Premium, Notificações, Sobre, Ajuda, Sair)

import { icons, getCPlusAppIconSvg } from '../components/logo.js';
import { escapeHtml } from '../components/channelCard.js';
import { androidBridge } from '../services/androidBridge.js';
import { channelProvider } from '../services/channelProvider.js';
import { t } from '../services/i18n.js';

export function renderProfilePage(state) {
  const { profile, profileSubView, notifications, favorites, history, settings } = state;
  const lang = settings.language;

  if (profileSubView === 'edit-profile') {
    return renderEditProfileView(profile);
  }
  if (profileSubView === 'premium') {
    return renderPremiumView(profile);
  }
  if (profileSubView === 'notifications') {
    return renderNotificationsView(notifications);
  }
  if (profileSubView === 'about') {
    return renderAboutView();
  }
  if (profileSubView === 'help') {
    return renderHelpView();
  }

  const initials = getInitials(profile.name || 'C+');
  const unreadCount = notifications.filter((n) => !n.read).length;

  return `
    <div class="profile-page anim-enter">
      <!-- User Summary -->
      <section class="profile-hero">
        <div class="profile-avatar">${escapeHtml(initials)}</div>
        <h1 class="profile-name">${escapeHtml(profile.signedIn ? profile.name : 'Visitante C+')}</h1>
        ${
          profile.signedIn && profile.email
            ? `<p class="profile-email">${escapeHtml(profile.email)}</p>`
            : `<p class="profile-email">Sessão local</p>`
        }
        <div class="profile-status" style="color:${profile.isPremium ? 'var(--brand-gold)' : 'var(--text-secondary)'};">
          ${profile.isPremium ? icons.crown : icons.profile}
          <span>${profile.signedIn ? (profile.isPremium ? 'Premium' : 'Conta Ativa') : 'Modo Convidado'}</span>
        </div>
        <p style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">
          ${favorites.length} favoritos · ${history.length} no histórico
        </p>
      </section>

      <!-- Account & App Menu -->
      <div class="menu-list">
        <button type="button" class="menu-row" data-action="open-profile-subview" data-subview="edit-profile">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.profile}</span>
            <span class="menu-row__label">Meu Perfil</span>
          </span>
          <span class="menu-row__right">${icons.chevronRight}</span>
        </button>

        <button type="button" class="menu-row" data-action="open-profile-subview" data-subview="premium">
          <span class="menu-row__left">
            <span class="menu-row__icon" style="color:var(--brand-gold);">${icons.crown}</span>
            <span class="menu-row__label">Plano Premium</span>
          </span>
          <span class="menu-row__right">
            <span>${profile.isPremium ? 'Ativo' : 'Atualizar'}</span>
            ${icons.chevronRight}
          </span>
        </button>

        <button type="button" class="menu-row" data-action="navigate" data-route="history">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.history}</span>
            <span class="menu-row__label">${t(lang, 'navHistory')}</span>
          </span>
          <span class="menu-row__right">
            <span class="tabular-nums">${history.length}</span>
            ${icons.chevronRight}
          </span>
        </button>

        <button type="button" class="menu-row" data-action="open-profile-subview" data-subview="notifications">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.bell}</span>
            <span class="menu-row__label">Notificações</span>
          </span>
          <span class="menu-row__right">
            ${unreadCount > 0 ? `<span style="color:var(--brand-red);font-weight:700;">${unreadCount}</span>` : ''}
            ${icons.chevronRight}
          </span>
        </button>

        <button type="button" class="menu-row" data-action="navigate" data-route="settings">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.settings}</span>
            <span class="menu-row__label">${t(lang, 'navSettings')}</span>
          </span>
          <span class="menu-row__right">${icons.chevronRight}</span>
        </button>

        <button type="button" class="menu-row" data-action="open-profile-subview" data-subview="about">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.info}</span>
            <span class="menu-row__label">Sobre a aplicação</span>
          </span>
          <span class="menu-row__right">${icons.chevronRight}</span>
        </button>

        <button type="button" class="menu-row" data-action="open-profile-subview" data-subview="help">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.help}</span>
            <span class="menu-row__label">Ajuda e suporte</span>
          </span>
          <span class="menu-row__right">${icons.chevronRight}</span>
        </button>

        <button type="button" class="menu-row" data-action="profile-sign-out">
          <span class="menu-row__left">
            <span class="menu-row__icon" style="color:var(--brand-red);">${icons.logout}</span>
            <span class="menu-row__label">${profile.signedIn ? 'Sair' : 'Iniciar Sessão'}</span>
          </span>
          <span class="menu-row__right">${icons.chevronRight}</span>
        </button>
      </div>

      <!-- C+ Premium Promo Card -->
      <section class="premium-banner" aria-label="C+ Premium">
        <div class="premium-banner__top">
          <div class="premium-banner__crown">${icons.crown}</div>
          <div>
            <h2 style="font-family:var(--font-display);font-size:1.05rem;font-weight:700;color:var(--brand-gold);">
              C+ Premium
            </h2>
            <p style="font-size:0.84rem;color:var(--text-secondary);">
              Mais canais, qualidade máxima e experiência sem interrupções.
            </p>
          </div>
        </div>
        <button type="button" class="btn btn--gold btn--full" data-action="open-profile-subview" data-subview="premium">
          ${profile.isPremium ? 'Gerir Plano Premium' : 'Atualizar Agora'}
        </button>
      </section>
    </div>
  `;
}

function renderEditProfileView(profile) {
  return `
    <div class="profile-page anim-enter">
      <div style="display:flex;align-items:center;gap:10px;">
        <button type="button" class="icon-btn" data-action="close-profile-subview" aria-label="Voltar">
          ${icons.back}
        </button>
        <h1 style="font-family:var(--font-display);font-size:1.15rem;font-weight:700;">Meu Perfil</h1>
      </div>

      <form id="profile-edit-form" class="epg-card" style="gap:14px;">
        <div class="field-group">
          <label class="field-label" for="profile-name-input">Nome completo</label>
          <input
            id="profile-name-input"
            name="name"
            type="text"
            class="field-input"
            value="${escapeHtml(profile.name)}"
            required
          />
        </div>
        <div class="field-group">
          <label class="field-label" for="profile-email-input">Email</label>
          <input
            id="profile-email-input"
            name="email"
            type="email"
            class="field-input"
            value="${escapeHtml(profile.email)}"
            placeholder="nome@exemplo.com"
          />
        </div>
        <button type="submit" class="btn btn--primary btn--full">Guardar alterações</button>
      </form>
    </div>
  `;
}

function renderPremiumView(profile) {
  return `
    <div class="profile-page anim-enter">
      <div style="display:flex;align-items:center;gap:10px;">
        <button type="button" class="icon-btn" data-action="close-profile-subview" aria-label="Voltar">
          ${icons.back}
        </button>
        <h1 style="font-family:var(--font-display);font-size:1.15rem;font-weight:700;">Plano Premium</h1>
      </div>

      <div class="premium-banner">
        <div class="premium-banner__top">
          <div class="premium-banner__crown">${icons.crown}</div>
          <div>
            <h2 style="font-family:var(--font-display);font-size:1.15rem;font-weight:800;color:var(--brand-gold);">
              ${profile.isPremium ? 'C+ Premium Ativo' : 'C+ Gratuito'}
            </h2>
            <p style="font-size:0.86rem;color:var(--text-secondary);">
              Estado da conta: ${profile.isPremium ? 'Subscrição Premium' : 'Plano Base'}
            </p>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;font-size:0.88rem;color:var(--text-primary);padding-top:4px;">
          <div>✓ Acesso prioritário a transmissões em 1080p e 4K</div>
          <div>✓ Sincronização rápida de favoritos e histórico</div>
          <div>✓ Navegação limpa sem interrupções</div>
        </div>
        <button type="button" class="btn btn--gold btn--full" data-action="toggle-premium-plan">
          ${profile.isPremium ? 'Alternar para Plano Base' : 'Ativar C+ Premium'}
        </button>
      </div>
    </div>
  `;
}

function renderNotificationsView(notifications) {
  return `
    <div class="profile-page anim-enter">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <button type="button" class="icon-btn" data-action="close-profile-subview" aria-label="Voltar">
            ${icons.back}
          </button>
          <h1 style="font-family:var(--font-display);font-size:1.15rem;font-weight:700;">Notificações</h1>
        </div>
        ${
          notifications.length > 0
            ? `<button type="button" class="channel-section__see-all" data-action="mark-all-notifications-read">Marcar lidas</button>`
            : ''
        }
      </div>

      ${
        notifications.length === 0
          ? `<div class="empty-state" style="min-height:40vh;">
              <p class="empty-state__title">Sem notificações</p>
              <p class="empty-state__desc">Está tudo em dia.</p>
            </div>`
          : `<div class="history-list">
              ${notifications
                .map(
                  (n) => `
                  <div class="epg-card" style="border-color:${n.read ? 'var(--border-subtle)' : 'var(--brand-red-border)'};">
                    <div style="display:flex;justify-content:space-between;gap:8px;">
                      <strong style="font-size:0.94rem;">${escapeHtml(n.title)}</strong>
                      <span style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(n.time)}</span>
                    </div>
                    <p style="font-size:0.84rem;color:var(--text-secondary);">${escapeHtml(n.body)}</p>
                  </div>`
                )
                .join('')}
            </div>`
      }
    </div>
  `;
}

export function renderAboutView() {
  const mode = channelProvider.getSourceMode();
  const bridgeReady = androidBridge.isEmbedded();
  return `
    <div class="profile-page anim-enter">
      <div style="display:flex;align-items:center;gap:10px;">
        <button type="button" class="icon-btn" data-action="close-profile-subview" aria-label="Voltar">
          ${icons.back}
        </button>
        <h1 style="font-family:var(--font-display);font-size:1.15rem;font-weight:700;">Sobre a aplicação</h1>
      </div>

      <div class="epg-card" style="align-items:center;text-align:center;padding:24px 16px;gap:10px;">
        ${getCPlusAppIconSvg(72)}
        <h2 style="font-family:var(--font-display);font-size:1.3rem;font-weight:800;margin-top:4px;">C+</h2>
        <p style="font-size:0.86rem;color:var(--text-secondary);">Versão 1.0.0 · Interface WebView Android</p>
        <p style="font-size:0.84rem;color:var(--text-secondary);max-width:420px;line-height:1.5;">
          Plataforma de streaming desenhada para integração nativa no Android Studio, com suporte à camada de dados IPTV.org e reprodução modular.
        </p>
      </div>

      <div class="menu-list">
        <div class="menu-row">
          <span class="menu-row__label">Fonte de canais</span>
          <span class="menu-row__right">${mode === 'demo' ? 'Demonstração local' : mode}</span>
        </div>
        <div class="menu-row">
          <span class="menu-row__label">Total de canais carregados</span>
          <span class="menu-row__right tabular-nums">${channelProvider.getAll().length}</span>
        </div>
        <div class="menu-row">
          <span class="menu-row__label">Integração WebView Android</span>
          <span class="menu-row__right">${bridgeReady ? 'Nativo ligado' : 'Pronto (Bridge JS)'}</span>
        </div>
      </div>
    </div>
  `;
}

function renderHelpView() {
  return `
    <div class="profile-page anim-enter">
      <div style="display:flex;align-items:center;gap:10px;">
        <button type="button" class="icon-btn" data-action="close-profile-subview" aria-label="Voltar">
          ${icons.back}
        </button>
        <h1 style="font-family:var(--font-display);font-size:1.15rem;font-weight:700;">Ajuda e suporte</h1>
      </div>

      <div class="history-list">
        <div class="epg-card">
          <strong style="font-size:0.93rem;">Como controlar brilho e volume no Player?</strong>
          <p style="font-size:0.84rem;color:var(--text-secondary);line-height:1.45;">
            Deslize verticalmente no lado esquerdo do ecrã de vídeo para ajustar o brilho e no lado direito para ajustar o volume. Toque uma vez para mostrar ou ocultar os controlos e duas vezes para reproduzir ou pausar.
          </p>
        </div>
        <div class="epg-card">
          <strong style="font-size:0.93rem;">Como filtrar canais por país e categoria?</strong>
          <p style="font-size:0.84rem;color:var(--text-secondary);line-height:1.45;">
            Aceda ao separador Explorar, selecione um ou vários países e categorias e toque em Aplicar Filtros. A tela inicial será atualizada automaticamente.
          </p>
        </div>
        <div class="epg-card">
          <strong style="font-size:0.93rem;">Como integrar canais reais da fonte IPTV.org?</strong>
          <p style="font-size:0.84rem;color:var(--text-secondary);line-height:1.45;">
            A camada Android pode chamar window.CPlusBridge.setChannels(lista) ou utilizar channelProvider.loadFromIPTVOrg() para injetar canais reais diretamente na interface.
          </p>
        </div>
      </div>
    </div>
  `;
}

function getInitials(name) {
  const parts = String(name).trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return String(name).slice(0, 2).toUpperCase();
}
