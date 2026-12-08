import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSearchParams } from "react-router-dom";

const DigitlyPrivacy = () => {
  const { language: contextLanguage } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const forcedLang = searchParams.get("lang");
  const language = forcedLang === "en" || forcedLang === "es" ? forcedLang : contextLanguage;
  const title = language === "es" ? "Política de Privacidad - Digitly" : "Privacy Policy - Digitly";

  const changeLanguage = (nextLanguage: "en" | "es") => {
    const params = new URLSearchParams(searchParams);
    params.set("lang", nextLanguage);
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={language === "es" ? "Esta política de privacidad aplica a Digitly: Daily Numbers (la \"App\"), un juego diario de números para Apple Watch publicado por Jibaros en la Luna LLC (\"nosotros\"). Fecha de vigencia: 8 de diciembre de 2026." : "This privacy policy applies to Digitly: Daily Numbers (the \"App\"), a daily number puzzle game for Apple Watch published by Jibaros en la Luna LLC (\"we\", \"us\"). Effective date: December 8, 2026."} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.jibaroenlaluna.com/digitly-privacy-policy" />
      </Helmet>
      <Navigation />
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <Card>
          <CardHeader>
            <div className="flex justify-center gap-2 mb-4" role="group" aria-label={language === "es" ? "Idioma" : "Language"}>
              <Button type="button" size="sm" variant={language === "en" ? "default" : "outline"} aria-pressed={language === "en"} onClick={() => changeLanguage("en")}>English</Button>
              <Button type="button" size="sm" variant={language === "es" ? "default" : "outline"} aria-pressed={language === "es"} onClick={() => changeLanguage("es")}>Español</Button>
            </div>
            <CardTitle className="text-3xl font-bold text-center mb-4">{title}</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none dark:prose-invert" lang={language}>
            {language === "es" ? (
              <>
<p className="text-muted-foreground">{"Esta política de privacidad aplica a Digitly: Daily Numbers (la \"App\"), un juego diario de números para Apple Watch publicado por Jibaros en la Luna LLC (\"nosotros\"). Fecha de vigencia: 8 de diciembre de 2026."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Resumen</h3>
<p className="text-muted-foreground">{"Digitly no recopila datos personales. No hay cuentas, ni anuncios, ni analítica o rastreo de terceros. Tu progreso en el juego se queda en tus dispositivos y en tus propias cuentas de Apple."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Información guardada en tus dispositivos</h3>
<p className="text-muted-foreground">{"La App guarda tu progreso, racha, congelamientos, nivel y ajustes localmente en tu Apple Watch (y en el contenedor de la app en tu iPhone). Estos datos no se nos envían."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">iCloud</h3>
<p className="text-muted-foreground">{"Si tienes sesión iniciada en iCloud, la App puede sincronizar tu progreso y ajustes entre tus dispositivos usando el almacenamiento clave-valor de iCloud de Apple. Estos datos se guardan en tu cuenta de iCloud bajo la política de privacidad de Apple. Nosotros no tenemos acceso a ellos."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Game Center</h3>
<p className="text-muted-foreground">{"La tabla de posiciones diaria usa Apple Game Center. Si tienes sesión iniciada en Game Center, tu apodo de Game Center y tu tiempo diario se comparten a través de Apple y se muestran a otros jugadores en la tabla. Game Center lo opera Apple bajo su propia política de privacidad. Puedes dejar de compartir tus resultados cerrando la sesión de Game Center en los ajustes de tu dispositivo."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Suscripciones y compras</h3>
<p className="text-muted-foreground">{"Digitly Pro es una suscripción opcional de renovación automática que se vende a través del App Store. Los pagos los procesa Apple por completo. No recibimos ni guardamos tu nombre, correo ni información de pago. Solo recibimos de Apple informes de ventas anónimos y agregados."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Publicidad y rastreo</h3>
<p className="text-muted-foreground">{"La App no muestra anuncios y no te rastrea en apps o sitios web de otras compañías. No usa tu identificador de publicidad."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Servicios de terceros</h3>
<p className="text-muted-foreground">{"La App solo usa servicios de Apple, cubiertos por la política de privacidad de Apple:"}</p>
<ul className="list-disc pl-6 text-muted-foreground space-y-1">
<li>{"Game Center"}</li>
<li>{"iCloud"}</li>
<li>{"App Store / StoreKit"}</li>
</ul>
<p className="text-muted-foreground mt-4"><a href="https://www.apple.com/legal/privacy/es/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">{"Política de Privacidad de Apple"}</a></p>
<h3 className="text-xl font-semibold mt-6 mb-3">Niños</h3>
<p className="text-muted-foreground">{"La App no está dirigida a menores de 13 años, y no recopilamos a sabiendas información personal de nadie."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Borrar tus datos</h3>
<p className="text-muted-foreground">{"Puedes borrar todos los datos de la App en tus dispositivos desinstalándola. Los datos de iCloud se manejan en los ajustes de iCloud de tu Apple ID, y los de Game Center en los ajustes de Game Center."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Cambios</h3>
<p className="text-muted-foreground">{"Podemos actualizar esta política de vez en cuando. Los cambios se publicarán en esta página con una nueva fecha de vigencia."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Contacto</h3>
<p className="text-muted-foreground">{"Preguntas sobre esta política: "}<a href="mailto:jribot@gmail.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">jribot@gmail.com</a></p>
              </>
            ) : (
              <>
<p className="text-muted-foreground">{"This privacy policy applies to Digitly: Daily Numbers (the \"App\"), a daily number puzzle game for Apple Watch published by Jibaros en la Luna LLC (\"we\", \"us\"). Effective date: December 8, 2026."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Summary</h3>
<p className="text-muted-foreground">{"Digitly does not collect personal data. There are no accounts, no ads, and no third-party analytics or tracking. Your game progress stays on your devices and in your own Apple accounts."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Information stored on your devices</h3>
<p className="text-muted-foreground">{"The App stores your game progress, streak, freezes, level and settings locally on your Apple Watch (and its companion iPhone app container). This data is not sent to us."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">iCloud</h3>
<p className="text-muted-foreground">{"If you are signed in to iCloud, the App may sync your progress and settings between your devices using Apple's iCloud key-value storage. This data is stored in your iCloud account under Apple's privacy policy. We cannot access it."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Game Center</h3>
<p className="text-muted-foreground">{"The daily leaderboard uses Apple Game Center. If you are signed in to Game Center, your Game Center nickname and your daily solve time are shared through Apple and shown to other players on the leaderboard. Game Center is operated by Apple under its own privacy policy. You can stop sharing scores by signing out of Game Center in your device settings."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Subscriptions and purchases</h3>
<p className="text-muted-foreground">{"Digitly Pro is an optional auto-renewable subscription sold through the App Store. Payments are processed entirely by Apple. We do not receive or store your name, email or payment information. We only receive anonymous, aggregated sales reports from Apple."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Advertising and tracking</h3>
<p className="text-muted-foreground">{"The App shows no ads and does not track you across apps or websites owned by other companies. It does not use your advertising identifier."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Third-party services</h3>
<p className="text-muted-foreground">{"The App only uses Apple services, each covered by Apple's privacy policy:"}</p>
<ul className="list-disc pl-6 text-muted-foreground space-y-1">
<li>{"Game Center"}</li>
<li>{"iCloud"}</li>
<li>{"App Store / StoreKit"}</li>
</ul>
<p className="text-muted-foreground mt-4"><a href="https://www.apple.com/legal/privacy/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">{"Apple Privacy Policy"}</a></p>
<h3 className="text-xl font-semibold mt-6 mb-3">Children</h3>
<p className="text-muted-foreground">{"The App is not directed to children under 13, and we do not knowingly collect personal information from anyone."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Deleting your data</h3>
<p className="text-muted-foreground">{"You can delete all App data on your devices by uninstalling the App. iCloud data can be managed in your Apple ID iCloud settings, and Game Center data in your Game Center settings."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Changes</h3>
<p className="text-muted-foreground">{"We may update this policy from time to time. Changes will be posted on this page with a new effective date."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Contact</h3>
<p className="text-muted-foreground">{"Questions about this policy: "}<a href="mailto:jribot@gmail.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">jribot@gmail.com</a></p>
              </>
            )}
            <hr className="my-6 border-border" />
            {language === "es" ? (
              <>
<h3 className="text-xl font-semibold mt-6 mb-3">Este sitio web (no la App Digitly)</h3>
<p className="text-muted-foreground">Las declaraciones anteriores se refieren a la App para Apple Watch. Este sitio web utiliza servicios separados.</p>
<p className="text-muted-foreground">La analítica de visitantes de Lovable no usa cookies, no guarda nada en tu dispositivo, no conserva direcciones IP y no identifica a los visitantes. Registra las páginas visitadas, la procedencia de los visitantes, el país, navegador, sistema operativo, tipo de dispositivo, tiempo en la página, velocidad de carga, errores y clics. Los datos detallados se conservan durante 90 días y los resúmenes diarios durante un año. Lovable recopila estos datos para nosotros. La <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">política de privacidad de Lovable</a> explica cómo los maneja.</p>
<p className="text-muted-foreground">Registramos clics y otras acciones de todos los visitantes, salvo cuando el navegador envía una señal de Control Global de Privacidad. Contamos estadísticas básicas de todos los visitantes: páginas visitadas, tiempo en la página, velocidad de carga y errores. Esto no usa cookies y no te identifica.</p>
<p className="text-muted-foreground">Nuestro proveedor de alojamiento establece una cookie estrictamente necesaria. Garantiza que todas las páginas que cargues provengan de la misma versión del sitio. No contiene información sobre ti y caduca en un plazo de 7 días.</p>
<p className="text-muted-foreground">Este sitio también usa Google Tag Manager y Google AdSense. Google recibe información del navegador, dispositivo y visitas, y puede guardar cookies para publicidad y medición. Consulta la <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">política de privacidad de Google</a>. Nuestras estadísticas de tráfico se envían a Supabase e incluyen las páginas visitadas, un identificador de sesión guardado en el navegador, información del navegador y dispositivo, referencias y parámetros de campañas. La atribución de campañas se guarda en el almacenamiento del navegador y en una cookie compartida entre nuestros subdominios, y caduca tras 30 días de inactividad. El inicio de sesión del sitio usa Supabase para guardar información de la cuenta y una sesión en el navegador; es independiente de Digitly, que no tiene cuentas.</p>
              </>
            ) : (
              <>
<h3 className="text-xl font-semibold mt-6 mb-3">This website (not the Digitly App)</h3>
<p className="text-muted-foreground">The statements above concern the Apple Watch App. This website uses separate services.</p>
<p className="text-muted-foreground">Lovable's visitor analytics uses no cookies, stores nothing on your device, does not keep IP addresses and does not identify visitors. It records pages visited, where visitors came from, country, browser, operating system, device type, time on page, page speed, errors and clicks. Detailed data is kept for 90 days and daily summaries for a year. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Lovable's privacy policy</a> explains how it handles it.</p>
<p className="text-muted-foreground">We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.</p>
<p className="text-muted-foreground">Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
<p className="text-muted-foreground">This website also uses Google Tag Manager and Google AdSense. Google receives browser, device and visit information and may store cookies for advertising and measurement. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google's privacy policy</a>. Our own traffic statistics are sent to Supabase and include pages visited, a browser-stored session identifier, browser and device information, referrers and campaign parameters. Campaign attribution is stored in browser storage and a cookie shared across our subdomains, and expires after 30 days of inactivity. Website sign-in uses Supabase to store account information and a browser session; it is separate from Digitly, which has no accounts.</p>
              </>
            )}
          </CardContent>
        </Card>
      </main>
      <footer className="bg-muted py-8 px-4 text-center">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Jibaro en la Luna LLC. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default DigitlyPrivacy;
