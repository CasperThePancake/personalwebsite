import { useMemo, useEffect, useRef } from "react";
import { select } from "d3-selection";
import { zoom } from "d3-zoom";
import world from '../assets/countries-110m.json'

import { geoNaturalEarth1, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client"

type Country = {
  id?: string | number;
  properties?: { name?: string };
  geometry?: GeoPermissibleObjects;
};

export const WorldMap = () => {
    // Zooming
    const svgRef = useRef<SVGSVGElement>(null);
    const gRef = useRef<SVGGElement>(null);

    useEffect(() => {
      const svg = select(svgRef.current!);
      const behavior = zoom<SVGSVGElement, unknown>()
        .scaleExtent([1, 8])
        .translateExtent([[0, 0], [W, H]])
        .on("zoom", (e) => gRef.current!.setAttribute("transform", e.transform.toString()));
      svg.call(behavior);
      return () => { svg.on(".zoom", null); };
    }, []);

    // Map rendering
    const W = 890, H = 450;

    const { countries, path } = useMemo(() => {
      const countries = (
        feature(world as any, (world as any).objects.countries) as unknown as {
          features: Country[];
        }
      ).features;
        const projection = geoNaturalEarth1().fitSize([W, H], { type: "FeatureCollection", features: countries } as any);
        return { countries, path: geoPath(projection) };
    }, []);

    // Click logic
    const clickedCountry = (country: Country) => {
      console.log(country.id, country.properties?.name);
    };
    
      return (
          <div style={{ position: "fixed", top: 24, left: 0, right: 0, bottom: 0 }}>
              <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} style={{ display: "block", width: "100%", height: "100%", touchAction: "none" }}>
                <style>{`
                    .country { cursor: pointer; transition: fill 0.15s; }
                    .country:hover { fill: #6e6e6e; }
                  `}</style>
              <g ref={gRef}>
                {countries.map((c: Country) => (
                  <path className="country" key={c.id} d={path(c as any) ?? ""} onClick={() => clickedCountry(c)} fill="#ddd" stroke="#fff" strokeWidth={0.5} vectorEffect="non-scaling-stroke" />
                ))}
              </g>
            </svg>
          </div>
      );
}