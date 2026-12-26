import { useRef, useEffect, useState, useMemo } from "react";
import {
  EdgeHandling,
  drawGrid,
  toggleCell,
  resizeGrid,
  getGridDetails,
  drawCells,
  doGeneration,
  LifePresets,
  countAlive,
} from "../hooks/useAutomaton";
import { NumberInput, Select, Switch, ActionIcon } from "@mantine/core";
import {
  IconPlayerPlay,
  IconPlayerStop,
  IconTrash,
  IconChevronsRight,
} from "@tabler/icons-react";

export const GameOfLife = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  // Setting states
  const [gridX, setGridX] = useState<number>(10);
  const [gridY, setGridY] = useState<number>(10);
  const [edgeHandling, setEdgeHandling] = useState<EdgeHandling>(
    EdgeHandling.WRAP,
  );
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [minStayLive, setMinStayLive] = useState<number>(2);
  const [maxStayLive, setMaxStayLive] = useState<number>(3);
  const [minComeLive, setMinComeLive] = useState<number>(3);
  const [maxComeLive, setMaxComeLive] = useState<number>(3);
  const [genTime, setGenTime] = useState<number>(1.0);
  const [simulating, setSimulating] = useState<boolean>(false);

  type PresetKey = keyof typeof LifePresets;

  const PRESET_LABELS: Record<PresetKey, string> = {
    CONWAY: "Conway",
  };

  const PRESET_OPTIONS = [
    ...Object.entries(PRESET_LABELS).map(([value, label]) => ({
      value,
      label,
    })),
    { value: "CUSTOM", label: "Custom", disabled: true }, // shown, but not clickable
  ];

  const currentPreset =
    (Object.keys(LifePresets) as PresetKey[]).find((key) => {
      const p = LifePresets[key];
      return (
        p.minStayLive === minStayLive &&
        p.maxStayLive === maxStayLive &&
        p.minComeLive === minComeLive &&
        p.maxComeLive === maxComeLive
      );
    }) ?? "CUSTOM";

  const applyPreset = (value: string | null) => {
    if (!value || value === "CUSTOM") return;
    const p = LifePresets[value as PresetKey];
    setMinStayLive(p.minStayLive);
    setMaxStayLive(p.maxStayLive);
    setMinComeLive(p.minComeLive);
    setMaxComeLive(p.maxComeLive);
  };

  // Grid state and methods
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  const { cellWidth, beginX, beginY } = useMemo(
    () => getGridDetails(gridX, gridY, canvasSize.width, canvasSize.height),
    [gridX, gridY, canvasSize.width, canvasSize.height],
  );

  const [grid, setGrid] = useState<boolean[][]>(() =>
    Array.from({ length: gridY }, () => Array(gridX).fill(false)),
  );

  const clearGrid = () => {
    setGrid((prev) => prev.map((row) => row.map(() => false)));
    setGeneration(0);
    setSimulating(false);
  };

  // Stats
  const [generation, setGeneration] = useState<number>(0);
  const numberAlive = useMemo(() => countAlive(grid), [grid]);

  // Game loop
  // Track canvas size
  useEffect(() => {
    const canvas = ref.current!;
    const box = canvas.parentElement!;

    const observer = new ResizeObserver(() => {
      canvas.width = box.clientWidth;
      canvas.height = box.clientHeight;
      setCanvasSize({ width: canvas.width, height: canvas.height });
    });

    observer.observe(box); // also fires once initially
    return () => observer.disconnect();
  }, []);

  // Draw
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (showGrid) drawGrid(cellWidth, gridX, beginX, gridY, beginY, canvas);
    drawCells(grid, cellWidth, gridX, beginX, gridY, beginY, canvas);
  }, [grid, gridX, gridY, cellWidth, beginX, beginY, showGrid, canvasSize]);

  // Simulation
  useEffect(() => {
    if (!simulating) return;

    const delay = Math.max(0.05, Number(genTime) || 1) * 1000; // seconds to ms

    const id = setInterval(() => {
      setGrid((prev) =>
        doGeneration(
          prev,
          edgeHandling,
          minStayLive,
          maxStayLive,
          minComeLive,
          maxComeLive,
        ),
      );
      setGeneration((prev) => prev + 1);
    }, delay);

    return () => clearInterval(id);
  }, [
    simulating,
    genTime,
    edgeHandling,
    minStayLive,
    maxStayLive,
    minComeLive,
    maxComeLive,
  ]);

  // Mouse input
  useEffect(() => {
    const canvas = ref.current!;
    const visited = new Set<string>();
    let down = false;

    const paint = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = Math.floor((e.clientX - rect.left - beginX) / cellWidth);
      const y = Math.floor((e.clientY - rect.top - beginY) / cellWidth);
      const key = `${x},${y}`;

      if (visited.has(key)) return;
      visited.add(key);
      setGrid((prev) => toggleCell(prev, x, y)); // ignores out-of-bounds
    };

    const onDown = (e: MouseEvent) => {
      down = true;
      paint(e);
    };
    const onMove = (e: MouseEvent) => {
      if (down) paint(e);
    };
    const onUp = () => {
      down = false;
      visited.clear();
    };

    canvas.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      canvas.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [cellWidth, beginX, beginY]);

  return (
    <section className="w-full h-full flex flex-row">
      <section className="w-1/3 border-black border-r-2 h-full p-4">
        <h1 className="font-bold text-2xl text-center">Game of Life</h1>
        <p className="text-center">
          Generation {generation}, {numberAlive} alive
        </p>

        <div className="flex flex-row justify-center mt-2 mb-2 gap-2">
          <ActionIcon
            variant="filled"
            color={simulating ? "red" : "green"}
            onClick={() => setSimulating(!simulating)}
            size="xl"
            aria-label={simulating ? "Stop simulation" : "Start simulation"}
          >
            {simulating ? <IconPlayerStop /> : <IconPlayerPlay />}
          </ActionIcon>
          <ActionIcon
            variant="filled"
            color={"grey"}
            onClick={clearGrid}
            size="xl"
            aria-label={"Clear all cells"}
          >
            <IconTrash />
          </ActionIcon>
          <ActionIcon
            variant="filled"
            color={"yellow"}
            onClick={() => {
              setGrid((prev) =>
                doGeneration(
                  prev,
                  edgeHandling,
                  minStayLive,
                  maxStayLive,
                  minComeLive,
                  maxComeLive,
                ),
              );
              setGeneration((prev) => prev + 1);
            }}
            size="xl"
            aria-label={"Perform generation"}
          >
            <IconChevronsRight />
          </ActionIcon>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="font-bold text-xl">Grid settings</h1>
          <div>
            <p>Width (cells)</p>
            <NumberInput
              allowNegative={false}
              value={gridX}
              onChange={(value) => {
                const x = Math.max(1, Number(value));
                setGridX(x);
                setGrid((prev) => resizeGrid(prev, x, gridY));
              }}
              allowDecimal={false}
            />
          </div>

          <div>
            <p>Height (cells)</p>
            <NumberInput
              allowNegative={false}
              value={gridY}
              onChange={(value) => {
                const y = Math.max(1, Number(value));
                setGridY(y);
                setGrid((prev) => resizeGrid(prev, gridX, y));
              }}
              allowDecimal={false}
            />
          </div>

          <div>
            <p>Edge handling</p>
            <Select
              data={Object.values(EdgeHandling)}
              value={edgeHandling}
              onChange={(value) => {
                if (value !== null) {
                  setEdgeHandling(value as EdgeHandling);
                }
              }}
            />
          </div>

          <div className="flex flex-row gap-2 items-center">
            <Switch
              checked={showGrid}
              onChange={(event) => setShowGrid(event.currentTarget.checked)}
            />
            <p>Show grid</p>
          </div>
        </div>

        <h1 className="font-bold text-xl mt-2">Life settings</h1>

        <div className="flex flex-row items-center gap-2">
          <p>Preset</p>
          <Select
            data={PRESET_OPTIONS}
            value={currentPreset}
            onChange={applyPreset}
            allowDeselect={false}
          />
        </div>

        <div className="flex flex-col gap-2">
          <div>
            <p>Minimum neighbours to stay alive</p>
            <NumberInput
              allowNegative={false}
              min={0}
              max={maxStayLive}
              value={minStayLive}
              onChange={(value) =>
                setMinStayLive(Math.min(Number(value), maxStayLive))
              }
              allowDecimal={false}
            />
          </div>

          <div>
            <p>Maximum neighbours to stay alive</p>
            <NumberInput
              min={minStayLive}
              max={8}
              allowNegative={false}
              value={maxStayLive}
              onChange={(value) =>
                setMaxStayLive(
                  Math.max(minStayLive, Math.min(Number(value), 8)),
                )
              }
              allowDecimal={false}
            />
          </div>

          <div>
            <p>Minimum neighbours to come alive</p>
            <NumberInput
              allowNegative={false}
              min={0}
              max={maxComeLive}
              value={minComeLive}
              onChange={(value) =>
                setMinComeLive(Math.min(Number(value), maxComeLive))
              }
              allowDecimal={false}
            />
          </div>

          <div>
            <p>Maximum neighbours to come alive</p>
            <NumberInput
              min={minComeLive}
              max={8}
              allowNegative={false}
              value={maxComeLive}
              onChange={(value) =>
                setMaxComeLive(
                  Math.max(minComeLive, Math.min(Number(value), 8)),
                )
              }
              allowDecimal={false}
            />
          </div>
        </div>

        <h1 className="font-bold text-xl mt-2">Simulation settings</h1>

        <div className="flex flex-col gap-2">
          <div>
            <p>Time between generations (seconds)</p>
            <NumberInput
              allowNegative={false}
              value={genTime}
              onChange={(value) => setGenTime(Number(value))}
            />
          </div>
        </div>
      </section>
      <section className="w-2/3 h-full">
        <canvas ref={ref} />
      </section>
    </section>
  );
};
