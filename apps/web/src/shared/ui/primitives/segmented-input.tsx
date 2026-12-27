"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import * as React from "react";

import { useDirection } from "@/shared/ui/primitives/direction";
import { Input } from "@/shared/ui/primitives/input";

const ROOT_NAME = "SegmentedInput";
const ITEM_NAME = "SegmentedInputItem";

type Direction = "ltr" | "rtl";
type Orientation = "horizontal" | "vertical";
type Size = "default" | "sm" | "lg";
type Position = "isolated" | "first" | "middle" | "last";

interface SegmentedInputContextValue {
  dir?: Direction;
  orientation?: Orientation;
  size?: Size;
  disabled?: boolean;
  invalid?: boolean;
  required?: boolean;
}

const SegmentedInputContext = React.createContext<SegmentedInputContextValue | null>(null);

function useSegmentedInputContext(consumerName: string) {
  const context = React.useContext(SegmentedInputContext);
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${ROOT_NAME}\``);
  }
  return context;
}

interface SegmentedInputProps extends React.ComponentProps<"div">, useRender.ComponentProps<"div"> {
  dir?: Direction;
  orientation?: Orientation;
  size?: Size;
  disabled?: boolean;
  invalid?: boolean;
  required?: boolean;
}

function SegmentedInput({
  size = "default",
  dir: dirProp,
  orientation = "horizontal",
  children,
  className,
  render,
  disabled,
  invalid,
  required,
  ...props
}: SegmentedInputProps) {
  const contextDir = useDirection();
  const dir = dirProp ?? contextDir;

  const contextValue = React.useMemo<SegmentedInputContextValue>(
    () => ({
      dir,
      orientation,
      size,
      disabled,
      invalid,
      required,
    }),
    [dir, orientation, size, disabled, invalid, required]
  );

  const childrenArray = React.Children.toArray(children);
  const childrenCount = childrenArray.length;

  const segmentedInputItems = childrenArray.map((child, index) => {
    if (React.isValidElement<SegmentedInputItemProps>(child)) {
      if (!child.props.position) {
        let position: Position;

        if (childrenCount === 1) {
          position = "isolated";
        } else if (index === 0) {
          position = "first";
        } else if (index === childrenCount - 1) {
          position = "last";
        } else {
          position = "middle";
        }

        return React.cloneElement(child, { position });
      }
    }
    return child;
  });

  return (
    <SegmentedInputContext.Provider value={contextValue}>
      {useRender({
        defaultTagName: "div",
        props: mergeProps<"div">(
          {
            role: "group",
            "aria-orientation": orientation,
            dir,
            className: cn(
              "flex",
              orientation === "horizontal" ? "flex-row" : "flex-col",
              className
            ),
            children: segmentedInputItems,
          },
          props
        ),
        render,
        state: {
          slot: "segmented-input",
          orientation,
          disabled: disabled,
          invalid: invalid,
          required: required,
        },
      })}
    </SegmentedInputContext.Provider>
  );
}

const segmentedInputItemVariants = cva("", {
  variants: {
    position: {
      isolated: "",
      first: "",
      middle: "",
      last: "",
    },
    orientation: {
      horizontal: "",
      vertical: "",
    },
    size: {
      sm: "h-7 px-1.5 text-xs",
      default: "h-8 px-3",
      lg: "h-11 px-2.5",
    },
  },
  compoundVariants: [
    {
      position: "first",
      orientation: "vertical",
      class: "rounded-b-none",
    },
    {
      position: "middle",
      orientation: "vertical",
      class: "-mt-px rounded-none border-t-0",
    },
    {
      position: "last",
      orientation: "vertical",
      class: "-mt-px rounded-t-none border-t-0",
    },
  ],
  defaultVariants: {
    position: "isolated",
    orientation: "horizontal",
    size: "default",
  },
});

const horizontalItemVariants = cva("", {
  variants: {
    position: {
      isolated: "",
      first: "rounded-r-none",
      middle: "-ml-px rounded-none border-l-0",
      last: "-ml-px rounded-l-none border-l-0",
    },
  },
});

interface SegmentedInputItemProps
  extends
    React.ComponentProps<"input">,
    Omit<VariantProps<typeof segmentedInputItemVariants>, "size">,
    useRender.ComponentProps<"input"> {}

function SegmentedInputItem({
  render,
  className,
  position,
  disabled,
  required,
  ...props
}: SegmentedInputItemProps) {
  const context = useSegmentedInputContext(ITEM_NAME);

  const isDisabled = disabled ?? context.disabled;
  const isRequired = required ?? context.required;

  const itemClassName = cn(
    context.orientation !== "vertical" && horizontalItemVariants({ position }),
    segmentedInputItemVariants({
      position,
      orientation: context.orientation,
      size: context.size,
      className,
    })
  );

  const renderedElement = useRender({
    defaultTagName: "input",
    props: mergeProps<"input">(
      {
        "aria-invalid": context.invalid,
        "aria-required": isRequired,
        disabled: isDisabled,
        required: isRequired,
        className: itemClassName,
      },
      props
    ),
    render,
    state: {
      slot: "segmented-input-item",
      orientation: context.orientation,
      position,
      disabled: isDisabled,
      invalid: context.invalid,
      required: isRequired,
    },
  });

  if (render) {
    return renderedElement;
  }

  return (
    <Input
      aria-invalid={context.invalid}
      aria-required={isRequired}
      data-disabled={isDisabled ? "" : undefined}
      data-invalid={context.invalid ? "" : undefined}
      data-orientation={context.orientation}
      data-position={position}
      data-required={isRequired ? "" : undefined}
      data-slot="segmented-input-item"
      disabled={isDisabled}
      required={isRequired}
      {...props}
      className={itemClassName}
    />
  );
}

export { SegmentedInput, SegmentedInputItem, type SegmentedInputProps };
