(function () {
  const translations = {
    ko: {
      pageTitleHome: 'JESIM & TSSIM | 지진·쓰나미 시뮬레이션',
      pageDescHome: 'JESIM 지진 시뮬레이션 웹 실행 화면과 TSSIM 쓰나미 시뮬레이션 다운로드 페이지',
      ariaHome: '홈으로',
      navFeatures: '특징',
      navGuide: '사용법',
      navDownloads: '다운로드',
      navRun: '실행하기',
      eyebrow: 'Japan Earthquake & Tsunami Simulator',
      heroTitle: '지진과 쓰나미 전파를 한 화면에서 실험',
      heroLead: 'JESIM은 브라우저에서 바로 실행하는 지진 시뮬레이션 화면이고, TSSIM은 일본 주변 쓰나미 전파·관측점·도달시간·최대파고를 테스트하기 위한 Windows용 시뮬레이션 패키지입니다.',
      heroRun: '웹에서 JESIM 실행하기',
      heroDownload: 'TSSIM 다운로드',
      panelTitle: 'Simulation Panel',
      panelMode: 'Mode',
      panelPackage: 'Tsunami package',
      panelDisplay: 'Display',
      panelDisplayValue: 'Max height / Arrival',
      panelOutput: 'Output',
      panelOutputValue: 'Observation points',
      featuresTitle: '주요 특징',
      featuresDesc: '웹 실행용 JESIM과 다운로드용 TSSIM을 분리해서, 가볍게 실행해볼 수도 있고 Windows 환경에서 전체 쓰나미 시뮬레이션 패키지를 내려받아 테스트할 수도 있습니다.',
      f1Title: '브라우저 실행',
      f1Text: '홈의 실행하기 버튼을 누르면 JESIM 7.4.0 HTML 실행 화면으로 이동합니다. 별도 설치 없이 브라우저에서 바로 열 수 있습니다.',
      f2Title: '쓰나미 시뮬레이션 다운로드',
      f2Text: 'TSSIM Windows 패키지를 다운로드해서 로컬에서 실행할 수 있습니다. 관측점, 예보구역, WebSocket relay 관련 파일도 함께 보관됩니다.',
      f3Title: '최신 작업본 보관',
      f3Text: '최신 v152 소스 패키지도 함께 제공해서, 이후 수정이나 컴파일 작업을 이어가기 쉽게 구성했습니다.',
      guideTitle: '사용법',
      g1Title: '홈 접속',
      g1Text: '이 사이트의 index.html을 열면 안내, 특징, 다운로드 영역을 볼 수 있습니다.',
      g2Title: 'JESIM 실행',
      g2Text: '실행하기를 누르면 실행 화면으로 이동합니다. 필요하면 새 탭 또는 전체화면으로 열 수 있습니다.',
      g3Title: 'TSSIM 다운로드',
      g3Text: '다운로드 영역에서 Windows 실행 패키지를 내려받고 압축을 푼 뒤 tsunami_gui.exe를 실행합니다.',
      g4Title: '개발 이어가기',
      g4Text: '소스 패키지를 받은 뒤 MinGW-w64 환경에서 기존 빌드 스크립트로 다시 컴파일할 수 있습니다.',
      downloadsTitle: '다운로드',
      downloadsDesc: '웹 실행 파일과 지금까지 만든 TSSIM 패키지를 따로 받을 수 있게 넣었습니다.',
      d1Title: 'TSSIM Windows 패키지',
      d1Button: '다운로드',
      d1Text: '업로드한 tssim.zip을 사이트 다운로드용으로 포함했습니다. Windows에서 압축 해제 후 실행합니다.',
      d2Title: 'TSSIM v152 최신 소스',
      d2Button: '다운로드',
      d2Text: '현재 대화에서 정리한 v152 기준 소스 패키지입니다.',
      d3Title: 'JESIM 7.4.0 HTML',
      d3Button: '다운로드',
      d3Text: '브라우저 실행용 TurboWarp HTML 원본 압축입니다.',
      notice: '배포할 때는 이 폴더 전체를 그대로 웹 호스팅에 올리면 됩니다. GitHub Pages, Netlify, Vercel 같은 정적 호스팅에서도 동작합니다. 단, TSSIM Windows 프로그램은 브라우저 안에서 직접 실행되는 것이 아니라 다운로드 후 로컬에서 실행하는 방식입니다.',
      footer: 'JESIM / TSSIM static website package',
      pageTitleRun: 'JESIM 실행하기',
      runBrand: 'JESIM 실행 화면',
      runHome: '홈',
      runNewTab: '새 탭으로 열기',
      runDownload: 'TSSIM 다운로드',
      langLabel: '언어'
    },
    en: {
      pageTitleHome: 'JESIM & TSSIM | Earthquake and Tsunami Simulation',
      pageDescHome: 'A web launch page for JESIM earthquake simulation and a download page for the TSSIM tsunami simulator',
      ariaHome: 'Go to home',
      navFeatures: 'Features',
      navGuide: 'Guide',
      navDownloads: 'Downloads',
      navRun: 'Run',
      eyebrow: 'Japan Earthquake & Tsunami Simulator',
      heroTitle: 'Experiment with earthquake and tsunami propagation in one place',
      heroLead: 'JESIM is a browser-based earthquake simulation screen. TSSIM is a Windows package for testing tsunami propagation, observation points, arrival times, and maximum wave height around Japan.',
      heroRun: 'Run JESIM in browser',
      heroDownload: 'Download TSSIM',
      panelTitle: 'Simulation Panel',
      panelMode: 'Mode',
      panelPackage: 'Tsunami package',
      panelDisplay: 'Display',
      panelDisplayValue: 'Max height / Arrival',
      panelOutput: 'Output',
      panelOutputValue: 'Observation points',
      featuresTitle: 'Key Features',
      featuresDesc: 'JESIM for web execution and TSSIM for download are separated, so you can try the web version quickly or download the full tsunami simulation package for Windows testing.',
      f1Title: 'Run in browser',
      f1Text: 'Press the Run button on the home page to open the JESIM 7.4.0 HTML screen. It can be opened directly in a browser without installation.',
      f2Title: 'Download tsunami simulator',
      f2Text: 'Download the TSSIM Windows package and run it locally. Observation points, forecast zones, and WebSocket relay-related files are included.',
      f3Title: 'Latest working build included',
      f3Text: 'The latest v152 source package is also included so future editing and compilation can continue easily.',
      guideTitle: 'How to Use',
      g1Title: 'Open the home page',
      g1Text: 'Open index.html to see the overview, feature list, guide, and download section.',
      g2Title: 'Run JESIM',
      g2Text: 'Click Run to move to the execution page. You can also open it in a new tab or fullscreen mode.',
      g3Title: 'Download TSSIM',
      g3Text: 'Download the Windows package from the download section, unzip it, and run tsunami_gui.exe.',
      g4Title: 'Continue development',
      g4Text: 'After downloading the source package, compile it again with the existing build script in a MinGW-w64 environment.',
      downloadsTitle: 'Downloads',
      downloadsDesc: 'The web launch file and the TSSIM packages built so far are available separately.',
      d1Title: 'TSSIM Windows Package',
      d1Button: 'Download',
      d1Text: 'The uploaded tssim.zip is included as the website download package. Unzip it on Windows and run it locally.',
      d2Title: 'TSSIM v152 Latest Source',
      d2Button: 'Download',
      d2Text: 'This is the v152 source package organized in the current conversation.',
      d3Title: 'JESIM 7.4.0 HTML',
      d3Button: 'Download',
      d3Text: 'Original TurboWarp HTML package for browser execution.',
      notice: 'To deploy, upload this whole folder to a web host as-is. It works on static hosting services such as GitHub Pages, Netlify, and Vercel. The TSSIM Windows program does not run inside the browser; it must be downloaded and run locally.',
      footer: 'JESIM / TSSIM static website package',
      pageTitleRun: 'Run JESIM',
      runBrand: 'JESIM Run Screen',
      runHome: 'Home',
      runNewTab: 'Open in new tab',
      runDownload: 'Download TSSIM',
      langLabel: 'Language'
    },
    ja: {
      pageTitleHome: 'JESIM & TSSIM | 地震・津波シミュレーション',
      pageDescHome: 'JESIM地震シミュレーションのWeb実行画面とTSSIM津波シミュレーションのダウンロードページ',
      ariaHome: 'ホームへ',
      navFeatures: '特徴',
      navGuide: '使い方',
      navDownloads: 'ダウンロード',
      navRun: '実行する',
      eyebrow: 'Japan Earthquake & Tsunami Simulator',
      heroTitle: '地震と津波の伝播を一つの画面で実験',
      heroLead: 'JESIMはブラウザで直接実行できる地震シミュレーション画面です。TSSIMは日本周辺の津波伝播、観測点、到達時刻、最大波高をテストするためのWindows用シミュレーションパッケージです。',
      heroRun: 'ブラウザでJESIMを実行',
      heroDownload: 'TSSIMをダウンロード',
      panelTitle: 'Simulation Panel',
      panelMode: 'Mode',
      panelPackage: 'Tsunami package',
      panelDisplay: 'Display',
      panelDisplayValue: 'Max height / Arrival',
      panelOutput: 'Output',
      panelOutputValue: 'Observation points',
      featuresTitle: '主な特徴',
      featuresDesc: 'Web実行用のJESIMとダウンロード用のTSSIMを分けているため、ブラウザで手軽に試すことも、Windows環境で津波シミュレーション一式をダウンロードしてテストすることもできます。',
      f1Title: 'ブラウザで実行',
      f1Text: 'ホームの実行ボタンを押すとJESIM 7.4.0 HTML実行画面へ移動します。インストールなしでブラウザから直接開けます。',
      f2Title: '津波シミュレーションをダウンロード',
      f2Text: 'TSSIM Windowsパッケージをダウンロードしてローカル環境で実行できます。観測点、予報区域、WebSocket relay関連ファイルも含まれています。',
      f3Title: '最新作業版を同梱',
      f3Text: '最新のv152ソースパッケージも含めているため、以後の修正やコンパイル作業を続けやすい構成です。',
      guideTitle: '使い方',
      g1Title: 'ホームを開く',
      g1Text: 'index.htmlを開くと、案内、特徴、使い方、ダウンロード欄を確認できます。',
      g2Title: 'JESIMを実行',
      g2Text: '実行するを押すと実行画面へ移動します。必要に応じて新しいタブや全画面で開けます。',
      g3Title: 'TSSIMをダウンロード',
      g3Text: 'ダウンロード欄からWindows実行パッケージを取得し、解凍後にtsunami_gui.exeを実行します。',
      g4Title: '開発を続ける',
      g4Text: 'ソースパッケージを取得した後、MinGW-w64環境で既存のビルドスクリプトから再コンパイルできます。',
      downloadsTitle: 'ダウンロード',
      downloadsDesc: 'Web実行ファイルと、これまで作成したTSSIMパッケージを個別にダウンロードできます。',
      d1Title: 'TSSIM Windowsパッケージ',
      d1Button: 'ダウンロード',
      d1Text: 'アップロードされたtssim.zipをサイトのダウンロード用パッケージとして含めています。Windowsで解凍して実行します。',
      d2Title: 'TSSIM v152 最新ソース',
      d2Button: 'ダウンロード',
      d2Text: '現在の会話で整理したv152基準のソースパッケージです。',
      d3Title: 'JESIM 7.4.0 HTML',
      d3Button: 'ダウンロード',
      d3Text: 'ブラウザ実行用のTurboWarp HTML原本圧縮ファイルです。',
      notice: '公開するときは、このフォルダ全体をそのままWebホスティングにアップロードしてください。GitHub Pages、Netlify、Vercelなどの静的ホスティングでも動作します。ただし、TSSIM Windowsプログラムはブラウザ内で直接実行されるものではなく、ダウンロード後にローカルで実行する方式です。',
      footer: 'JESIM / TSSIM static website package',
      pageTitleRun: 'JESIMを実行',
      runBrand: 'JESIM実行画面',
      runHome: 'ホーム',
      runNewTab: '新しいタブで開く',
      runDownload: 'TSSIMをダウンロード',
      langLabel: '言語'
    }
  };

  const supported = ['ko', 'en', 'ja'];
  const langNames = { ko: '한국어', en: 'English', ja: '日本語' };

  function getInitialLang() {
    const url = new URL(window.location.href);
    const param = url.searchParams.get('lang');
    if (supported.includes(param)) return param;
    const saved = localStorage.getItem('jesim-tssim-lang');
    if (supported.includes(saved)) return saved;
    const nav = (navigator.language || '').toLowerCase();
    if (nav.startsWith('ja')) return 'ja';
    if (nav.startsWith('en')) return 'en';
    return 'ko';
  }

  function setLang(lang) {
    if (!supported.includes(lang)) lang = 'ko';
    const dict = translations[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (dict[key] !== undefined) node.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((node) => {
      const key = node.getAttribute('data-i18n-aria-label');
      if (dict[key] !== undefined) node.setAttribute('aria-label', dict[key]);
    });
    document.querySelectorAll('[data-i18n-title]').forEach((node) => {
      const key = node.getAttribute('data-i18n-title');
      if (dict[key] !== undefined) node.setAttribute('title', dict[key]);
    });
    const titleKey = document.body.getAttribute('data-page-title-key') || 'pageTitleHome';
    if (dict[titleKey]) document.title = dict[titleKey];
    const desc = document.querySelector('meta[name="description"]');
    if (desc && dict.pageDescHome) desc.setAttribute('content', dict.pageDescHome);
    document.querySelectorAll('[data-lang-button]').forEach((button) => {
      const active = button.getAttribute('data-lang-button') === lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-lang-label]').forEach((node) => {
      node.textContent = dict.langLabel || 'Language';
    });
    document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach((a) => {
      const raw = a.getAttribute('href');
      if (!raw || raw.startsWith('http') || raw.startsWith('#') || raw.includes('app/')) return;
      const parts = raw.split('#');
      const base = parts[0];
      const hash = parts[1] ? '#' + parts[1] : '';
      const [path, query] = base.split('?');
      const params = new URLSearchParams(query || '');
      params.set('lang', lang);
      a.setAttribute('href', path + '?' + params.toString() + hash);
    });
    localStorage.setItem('jesim-tssim-lang', lang);
  }

  function buildSwitcher(container) {
    if (!container) return;
    container.innerHTML = '';
    const label = document.createElement('span');
    label.className = 'lang-label';
    label.setAttribute('data-lang-label', '');
    label.textContent = '언어';
    container.appendChild(label);
    supported.forEach((lang) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('data-lang-button', lang);
      button.textContent = langNames[lang];
      button.addEventListener('click', () => setLang(lang));
      container.appendChild(button);
    });
  }

  window.setSiteLanguage = setLang;
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.language-switcher').forEach(buildSwitcher);
    setLang(getInitialLang());
  });
})();
