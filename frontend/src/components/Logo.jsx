import { Link } from "react-router";

const Logo = () => {
  return (
    <div className="flex flex-col leading-none text-lg gap-0.5 w-fit text-blue-700 font-bold">
      仮入部検索システム
      <span className="text-xs text-gray-500 font-bold">
        Produced by エンジニア班
      </span>
    </div>
  );
};

export { Logo };
