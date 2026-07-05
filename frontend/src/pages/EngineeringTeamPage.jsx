import { Container } from "../components/Container";

const EngineeringTeamPage = () => {
  return (
    <Container>
      <h1 className="mt-8 font-bold text-2xl">エンジニア班とは?</h1>
      <div className="mt-8 leading-8 flex flex-col gap-6">
        <p>
          81期の皆さん合格おめでとうございます🌸🌸
        </p>
        <p>
          エンジニア班は有志による団体で、文化祭のシステムの開発などを行っています。プログラミングが好きな人にとっては，最高の青春を過ごせる最高の場所になるはずっ!!
        </p>
        <p>
          ちょっと興味が出てきましたか...?
          プログラミングが得意でなくても，興味を持ってくれた時点でとてもうれしいです!!
        </p>
        <p>
          エンジニア班では仮入部は行いませんが，仮入部の際にエンジニア班のメンバーがいたら，気兼ねなく声をかけてください!!
          また，エンジニア班のメンバーの LINE
          を追加してもらえれば，エンジニア班のコト，何でも教えます!!
        </p>
        <ul className="w-fit ml-auto flex flex-col gap-2 leading-normal">
          <li>エンジニア班一同</li>
        </ul>
      </div>
    </Container>
  );
};

export { EngineeringTeamPage };
