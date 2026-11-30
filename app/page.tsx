export default function Accueil() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-between px-5 py-8">
      <header className="text-xl font-bold tracking-tight text-petrole">
        Bilan
      </header>

      <section className="py-12">
        <h1 className="text-4xl leading-[1.1] font-extrabold tracking-tight sm:text-5xl">
          Vos clients savent ce qu&apos;ils ont eu pour leur argent. Sans que
          vous y pensiez.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gris">
          Vous achetez et revendez des véhicules pour le compte de vos clients.
          Bilan leur envoie chaque 1er du mois un rapport clair, à vos couleurs.
        </p>
        <ul className="mt-6 space-y-2 text-base">
          <li>Vous saisissez les chiffres du mois en une minute.</li>
          <li>Le rapport se met en page tout seul.</li>
          <li>Vous voyez quand chaque client l&apos;a lu.</li>
        </ul>
        <a
          href="https://buy.stripe.com/test_4gMaER4O2dF28hu9sS6c000"
          className="mt-8 block rounded-md bg-petrole px-6 py-4 text-center text-lg font-bold text-white active:bg-encre"
        >
          Commencer, c&apos;est gratuit
        </a>
        <p className="mt-3 text-sm text-gris">
          Page en construction : le parcours arrive dans les prochaines étapes.
        </p>
      </section>

      <footer className="text-sm text-gris">© Bilan</footer>
    </main>
  );
}
