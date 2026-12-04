/**
 * ============================================================================
 * НАСТРОЙКИ ВЕБ-ВИЗИТКИ НАДЕЖДЫ ШАРИПОВОЙ («НАШЕ АГЕНТСТВО»)
 * ============================================================================
 */

window.MARINA_CONFIG = {
  agentName: "Надежда Шарипова",
  roleTitle: "Эксперт по недвижимости • Москва и все города России",

  agencyName: "НАШЕ АГЕНТСТВО",
  agencySlogan: "НЕДВИЖИМОСТЬ ДЛЯ ЖИЗНИ",
  branchInfo: "Филиал: Москва, МО и все города России",
  headOfficeInfo: "Головной офис: г. Ростов-на-Дону, ул. Мечникова, 114",

  phone: "+7 985 355 58 63",
  phoneDigits: "79853555863",
  email: "n.sharipylui@yandex.ru",

  telegramUsername: "KompaS_ss_braid",
  whatsappLink: "https://wa.me/79853555863",
  maxLink: "https://max.ru/u/f9LHodD0cOJBXkJLFIWgRNP1P6Qabt1y9bVgV-oISqKujTJs1fO7iV_kOZQ",

  // Фирменный портрет из папки assets/
  photoUrl: "./assets/nadezhda-portrait.jpg?v=20261204",

  // ЗАЩИЩЁННЫЙ РЕЖИМ (Cloudflare Worker): токен бота и ntfy.sh скрыты в секретах Cloudflare.
  leadProxyUrl: "https://nadezhda-lead-proxy.makarevichspb.workers.dev",

  // Коды регионов РФ (Наш.Дом.РФ / ЕИСЖС) для автообновляемой витрины раз в 2 дня:
  // 77 = Москва, 50 = Московская область
  showcaseRegions: "77,50",

  // Открытые поля очищены — вся отправка идёт через leadProxyUrl
  telegramBotToken: "",
  telegramChatId: "",
  crmSyncTopic: ""
};
