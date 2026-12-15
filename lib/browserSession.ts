import { Browser, BrowserContext, chromium, firefox, Page, type BrowserContextOptions, webkit } from '@playwright/test';

export type BrowserSessionOptions = Pick<
  BrowserContextOptions,
  'viewport' | 'deviceScaleFactor' | 'isMobile' | 'hasTouch' | 'userAgent'
> & {
  headless?: boolean;
};

export interface BrowserSession {
  browser: Browser;
  context: BrowserContext;
  page: Page;
  additionalContexts: BrowserContext[];
  contextOptions: BrowserContextOptions;
}

const appHttpCredentials = {
  username: 'asdf',
  password: 'nownew',
};

export async function createBrowserSession(options: BrowserSessionOptions = {}): Promise<BrowserSession> {
  const browserType = options.isMobile
    ? chromium
    : process.env.BROWSER_TYPE === 'firefox'
      ? firefox
      : process.env.BROWSER_TYPE === 'webkit'
        ? webkit
        : chromium;
  const isMobile = options.isMobile ?? false;
  const contextOptions: BrowserContextOptions = {
    viewport: isMobile ? options.viewport : null,
    deviceScaleFactor: isMobile ? options.deviceScaleFactor : undefined,
    isMobile,
    hasTouch: isMobile ? options.hasTouch : false,
    userAgent: isMobile ? options.userAgent : undefined,
    httpCredentials: appHttpCredentials,
  };
  const browser = await browserType.launch({
    headless: options.headless ?? false,
    args: [
      ...(!isMobile ? ['--start-maximized'] : []),
      '--disable-blink-features=AutomationControlled',
    ],
    ignoreDefaultArgs: ['--enable-automation'],
    timeout: 120000,
  });

  try {
    const context = await browser.newContext(contextOptions);
    const page = await context.newPage();

    return { browser, context, page, additionalContexts: [], contextOptions };
  } catch (error) {
    await browser.close();
    throw error;
  }
}

export async function createAuthenticatedContext(session: BrowserSession): Promise<BrowserContext> {
  const context = await session.browser.newContext(session.contextOptions);
  session.additionalContexts.push(context);
  return context;
}

export async function closeBrowserSession(session: BrowserSession | undefined): Promise<void> {
  if (!session) {
    return;
  }

  try {
    for (const context of session.additionalContexts) {
      await context.close();
    }
    await session.context.close();
  } finally {
    await session.browser.close();
  }
}