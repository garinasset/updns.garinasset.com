import Link from "next/link";
import { copy, type Locale } from "@/lib/i18n";
import { CopyCode } from "./copy-code";

const keyCommand = `wget -O /tmp/updns-public.pem https://downloads.garinasset.com/updns/openwrt/signing.pem
sha256sum /tmp/updns-public.pem`;
const fingerprint = "27ffe5d333a95b10c81de1279078036a00a4d169741a1f26c5e4e98e539aeb4e";
const installCommand = `cp /tmp/updns-public.pem /etc/apk/keys/updns.pem
. /etc/openwrt_release
RELEASE="\${DISTRIB_RELEASE%.*}"
ARCH="$(apk --print-arch)"
echo "https://downloads.garinasset.com/updns/openwrt/\${RELEASE}/\${ARCH}/packages.adb" >> /etc/apk/repositories.d/customfeeds.list
apk update
apk add updns luci-app-updns luci-i18n-updns-zh-cn`;

export function InstallGuide({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <div id="install" className="docs-block install-guide">
    <p className="eyebrow">{t.installLabel}</p>
    <h2>{t.installTitle}</h2>
    <p>{t.docsIntro}</p>
    <p>{t.installIntro}</p>
    <CopyCode value={keyCommand} locale={locale}/>
    <p className="fingerprint"><strong>{locale === "zh" ? "预期 SHA-256：" : "Expected SHA-256: "}</strong><code>{fingerprint}</code></p>
    <p>{t.verify}</p>
    <CopyCode value={installCommand} locale={locale}/>
    <p>{t.afterInstall}</p>
    <Link className="text-link" href={`/${locale}/docs`}>{t.readFull}</Link>
  </div>;
}
