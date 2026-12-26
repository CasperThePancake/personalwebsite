import { Divider } from "@mantine/core";
import { useNavigateTo } from "../navigation";

export const Games = () => {
  const navigateTo = useNavigateTo();
  return (
    <section className="p-6">
      <h1 className="text-2xl font-bold mb-2 text-center">Games</h1>
      <p>
        This website contains some self-made browser games, experiments, and
        simulations. Go ahead and give them a try!
      </p>

      <Divider className="mt-6 mb-6" color="dark" />

      <div className="flex flex-col items-center">
        <a
          href="/games/gameoflife"
          onClick={(e) => {
            e.preventDefault();
            navigateTo("gameoflife");
          }}
        >
          Game of Life
        </a>
      </div>
    </section>
  );
};
