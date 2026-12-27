"use client";

import { useState } from "react";
import Link from "next/link";
import { Library } from "@/types/library";
import FolderDefault from "@/assets/icons/folder/folder-default.svg";
import FolderHover from "@/assets/icons/folder/folder-hover.svg";

interface FolderProps {
  library: Library;
}

export default function Folder({ library }: FolderProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={`/space/${library.spaceId}/library/${library.libraryId}`}
      className="gap-1 flex flex-col items-center cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mx-2.75 my-4 w-28">
        {isHovered ? (
          <FolderHover className="block" />
        ) : (
          <FolderDefault className="block" />
        )}
      </div>
      <p className="w-full truncate text-center font-normal text-body-lg text-black">
        {library.name}
      </p>
    </Link>
  );
}
