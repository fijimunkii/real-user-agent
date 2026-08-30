// Robot user agent filter
// Check against fragments and examples of reported robot user agents
// https://www.projecthoneypot.org/robot_useragents.php?dt=7
const robots = [
  'bot',
  'spider',
  'crawler',
  'crawl',
  'slurp',
  'curl',
  'wget',
  'python',
  'urllib',
  'requests',
  'scrapy',
  'lwp',
  'libwww',
  'go-http-client',
  'java',
  'headless',
  'selenium',
  'phantomjs',
  'googlebot/2.1 (+http://www.google.com/bot.html)',
  'mozilla/5.0 (compatible; googlebot/2.1; +http://www.google.com/bot.html)',
  'mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
  'mozilla/5.0 (compatible; yandexbot/3.0; +http://yandex.com/bots)',
  'mozilla/5.0 (compatible; ahrefsbot/7.0; +http://ahrefs.com/robot/)',
  'mozilla/5.0 (compatible; semrushbot/7; +http://www.semrush.com/bot.html)',
  'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
  'twitterbot/1.0',
  'slackbot-linkexpanding 1.0 (+https://api.slack.com/robots)'
];

robots.is = ua => {
  if (typeof ua !== 'string') return false;
  const uaLower = ua.toLowerCase();
  return robots.some(pattern => uaLower.indexOf(pattern) !== -1);
};
robots.filter = data => Array.isArray(data) ? data.filter(ua => !robots.is(ua)) : data;

module.exports = robots;
