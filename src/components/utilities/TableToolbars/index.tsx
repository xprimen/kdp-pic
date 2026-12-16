"use client";
import { Button, ButtonProps } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ListFilter, LucideProps, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

type TLink = {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"] | "icon";
  link: string;
  label?: string;
  icon?: React.ReactElement<LucideProps>;
};

type Props = {
  add?: {
    single?: TLink;
    multiple?: TLink[];
  };
  filter?: {
    variant: ButtonProps["variant"] | "outline";
    size: ButtonProps["size"] | "icon";
    onClick: ButtonProps["onClick"];
    label: string;
    icon?: React.ReactElement<LucideProps>;
  };
  className?: string;
};

const buttonDefaultCfg = {
  add: {
    variant: "default",
    size: "default",
    link: "/secure",
    label: "Tambah",
    icon: <Plus size={20} />,
  },
  filter: {
    variant: "default",
    size: "default",
    onClick: () => {},
    label: "Filter",
    icon: <ListFilter size={20} />,
  },
};

const TableToolbars = ({ add, filter, className }: Props) => {
  const router = useRouter();
  // add = add
  //   ? typeof add === "object"
  //     ? (add as TLink)
  //     : (add as TLink[])
  //   : undefined;
  filter = { ...buttonDefaultCfg.filter, ...filter } as Props["filter"];
  return (
    <ScrollArea className={`py-4 px-2 ${className} bg-white relative`}>
      {add ? (
        add.single ? (
          <Button
            variant={add.single.variant}
            size={add.single.size}
            className="rounded-3xl mx-2 gap-2 border bg-white hover:bg-slate-200 text-slate-600"
            onClick={() => add.single?.link && router.push(add.single.link)}
          >
            {add.single.icon}
            {add.single.label}
          </Button>
        ) : (
          add.multiple &&
          add.multiple.map((item, index) => (
            <Button
              key={index}
              variant={item?.variant}
              size={item.size}
              className="rounded-3xl mx-2 gap-2 border bg-white hover:bg-slate-200 text-slate-600"
              onClick={() => router.push(item.link)}
            >
              {item.icon}
              {item.label}
            </Button>
          ))
        )
      ) : null}
      {filter && (
        <Button
          variant={filter?.variant}
          size={filter.size}
          className="rounded-3xl mx-2 gap-2 border bg-white hover:bg-slate-200 text-slate-600"
          onClick={filter.onClick}
        >
          {filter.icon}
          {filter.label}
        </Button>
      )}
    </ScrollArea>
  );
};

export default TableToolbars;
