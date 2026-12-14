export const Contact = () => {
  return (
    <section className="p-6">
      <h1 className="text-2xl font-bold mb-2 text-center">How to reach me</h1>
      <p>
        If for some reason you've decided you need to talk to me about something
        (whatever it is), you may reach me in the following ways:
      </p>
      <ul className="list-disc pl-6">
        <li>
          E-mail:{" "}
          <a href="mailto:vermeerencasper@gmail.com">
            vermeerencasper@gmail.com
          </a>
        </li>
        <li>
          <a href="https://instagram.com/casper_vermeeren" target="_blank">
            Instagram
          </a>{" "}
          (I will only respond if you seem interesting¹)
        </li>
        <li>Real life (good luck finding me)</li>
        <li>
          <a href="https://quivr.be" target="_blank">
            Quivr
          </a>{" "}
          (ID: 201186)
        </li>
      </ul>
      <p className="mt-20">¹ Or female</p>
    </section>
  );
};
