import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSearchParams } from "react-router-dom";

const DigitlyTerms = () => {
  const { language: contextLanguage } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const forcedLang = searchParams.get("lang");
  const language = forcedLang === "en" || forcedLang === "es" ? forcedLang : contextLanguage;
  const title = language === "es" ? "Términos de Uso - Digitly" : "Terms of Use - Digitly";

  const changeLanguage = (nextLanguage: "en" | "es") => {
    const params = new URLSearchParams(searchParams);
    params.set("lang", nextLanguage);
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={language === "es" ? "Estos Términos de Uso aplican a Digitly: Daily Numbers (la \"App\"), publicada por Jibaros en la Luna LLC (\"nosotros\"). Fecha de vigencia: 8 de diciembre de 2026. Al descargar o usar la App aceptas estos términos." : "These Terms of Use apply to Digitly: Daily Numbers (the \"App\"), published by Jibaros en la Luna LLC (\"we\", \"us\"). Effective date: December 8, 2026. By downloading or using the App you agree to these terms."} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.jibaroenlaluna.com/digitly-terms" />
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
<p className="text-muted-foreground">{"Estos Términos de Uso aplican a Digitly: Daily Numbers (la \"App\"), publicada por Jibaros en la Luna LLC (\"nosotros\"). Fecha de vigencia: 8 de diciembre de 2026. Al descargar o usar la App aceptas estos términos."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Licencia</h3>
<p className="text-muted-foreground">{"El uso de la App también se rige por el Acuerdo de Licencia de Usuario Final de Apple (EULA estándar)."} <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">{"EULA estándar de Apple"}</a> {"Si estos términos chocan con el EULA estándar, prevalece el EULA estándar."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">El juego</h3>
<p className="text-muted-foreground">{"El rompecabezas diario es gratis. Todos los jugadores tienen el mismo cada día y uno nuevo empieza a las 00:00 UTC. Las funciones, niveles y contenido pueden cambiar con el tiempo."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Suscripción Digitly Pro</h3>
<ul className="list-disc pl-6 text-muted-foreground space-y-1">
<li>{"Digitly Pro es una suscripción opcional de renovación automática: $1.99 (USD) al mes o $9.99 (USD) al año. Los precios pueden variar por país y se muestran en el App Store antes de comprar."}</li>
<li>{"Los nuevos suscriptores pueden tener una prueba gratis de 7 días. Si no cancelas al menos 24 horas antes de que termine la prueba, la suscripción empieza y se te cobra."}</li>
<li>{"El pago se carga a tu cuenta de Apple ID al confirmar la compra (o al terminar la prueba gratis)."}</li>
<li>{"La suscripción se renueva automáticamente a menos que desactives la renovación al menos 24 horas antes de que termine el período actual. Se cobra la renovación dentro de las 24 horas antes de que termine el período actual."}</li>
<li>{"Puedes manejar o cancelar tu suscripción en cualquier momento en los ajustes de tu Apple ID (Ajustes > tu nombre > Suscripciones). Al cancelar se detienen las renovaciones; mantienes Pro hasta el final del período pagado."}</li>
<li>{"Los reembolsos los maneja Apple según sus políticas."} <a href="https://reportaproblem.apple.com/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">{"pedir un reembolso"}</a></li>
</ul>
<h3 className="text-xl font-semibold mt-6 mb-3">Game Center y juego limpio</h3>
<p className="text-muted-foreground">{"La tabla de posiciones usa Apple Game Center. No hagas trampa, no manipules resultados ni uses un apodo ofensivo o que se haga pasar por otra persona. Podemos quitar resultados que parezcan inválidos."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Propiedad intelectual</h3>
<p className="text-muted-foreground">{"La App, su nombre, diseño, rompecabezas y contenido pertenecen a Jibaros en la Luna LLC. Puedes compartir tus resultados, pero no puedes copiar, revender ni hacer ingeniería inversa de la App salvo lo que permita la ley."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Exención y límite de responsabilidad</h3>
<p className="text-muted-foreground">{"La App se ofrece \"tal cual\", sin garantías de ningún tipo. En la medida que lo permita la ley, no somos responsables por daños indirectos o consecuentes que surjan del uso de la App."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Cambios</h3>
<p className="text-muted-foreground">{"Podemos actualizar estos términos. Los cambios se publicarán en esta página con una nueva fecha de vigencia. Si sigues usando la App, aceptas los términos actualizados."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Privacidad</h3>
<p className="text-muted-foreground">Ver nuestra <a href="/digitly-privacy-policy?lang=es" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Política de Privacidad de Digitly</a>.</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Contacto</h3>
<p className="text-muted-foreground">{""}<a href="mailto:jribot@gmail.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">jribot@gmail.com</a></p>
              </>
            ) : (
              <>
<p className="text-muted-foreground">{"These Terms of Use apply to Digitly: Daily Numbers (the \"App\"), published by Jibaros en la Luna LLC (\"we\", \"us\"). Effective date: December 8, 2026. By downloading or using the App you agree to these terms."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">License</h3>
<p className="text-muted-foreground">{"Your use of the App is also governed by Apple's Licensed Application End User License Agreement (Standard EULA)."} <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">{"Apple's Standard EULA"}</a> {"If these terms conflict with the Standard EULA, the Standard EULA controls."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">The game</h3>
<p className="text-muted-foreground">{"The daily puzzle is free. The same puzzle is available to all players each day and a new puzzle starts at 00:00 UTC. Features, levels and content may change over time."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Digitly Pro subscription</h3>
<ul className="list-disc pl-6 text-muted-foreground space-y-1">
<li>{"Digitly Pro is an optional auto-renewable subscription: $1.99 (USD) per month or $9.99 (USD) per year. Prices may vary by country and are shown in the App Store before you buy."}</li>
<li>{"New subscribers may get a 7-day free trial. If you do not cancel at least 24 hours before the trial ends, the subscription starts and you are charged."}</li>
<li>{"Payment is charged to your Apple ID account when you confirm the purchase (or when the free trial ends)."}</li>
<li>{"The subscription renews automatically unless you turn off auto-renew at least 24 hours before the end of the current period. Your account is charged for renewal within 24 hours before the end of the current period."}</li>
<li>{"You can manage or cancel your subscription anytime in your Apple ID account settings (Settings > your name > Subscriptions). Canceling stops future renewals; you keep Pro until the end of the period you paid for."}</li>
<li>{"Refunds are handled by Apple under its policies."} <a href="https://reportaproblem.apple.com/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">{"request a refund"}</a></li>
</ul>
<h3 className="text-xl font-semibold mt-6 mb-3">Game Center and fair play</h3>
<p className="text-muted-foreground">{"The leaderboard uses Apple Game Center. Do not cheat, manipulate scores, or use a nickname that is offensive or impersonates someone. We may remove scores that look invalid."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Intellectual property</h3>
<p className="text-muted-foreground">{"The App, its name, design, puzzles and content belong to Jibaros en la Luna LLC. You may share your results, but you may not copy, resell or reverse engineer the App except as allowed by law."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Disclaimer and limitation of liability</h3>
<p className="text-muted-foreground">{"The App is provided \"as is\" without warranties of any kind. To the extent allowed by law, we are not liable for indirect or consequential damages arising from your use of the App."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Changes</h3>
<p className="text-muted-foreground">{"We may update these terms. Changes will be posted on this page with a new effective date. Continued use of the App means you accept the updated terms."}</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Privacy</h3>
<p className="text-muted-foreground">See our <a href="/digitly-privacy-policy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Digitly Privacy Policy</a>.</p>
<h3 className="text-xl font-semibold mt-6 mb-3">Contact</h3>
<p className="text-muted-foreground">{""}<a href="mailto:jribot@gmail.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">jribot@gmail.com</a></p>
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

export default DigitlyTerms;
