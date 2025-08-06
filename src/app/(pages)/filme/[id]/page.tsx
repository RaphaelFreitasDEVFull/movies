"use client";

import { useParams } from "next/navigation";
import FilmeById from "./content";

const Wrap = () => {
  const params = useParams();
  return (
    <div className="wrap">
      <FilmeById params={{ id: params.id as string }} />
    </div>
  );
};

export default Wrap;
