import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "cn";

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  thumbLabel,
  valueText,
  ...props
}: SliderPrimitive.Root.Props & { thumbLabel?: string; valueText?: string }) {
  const _values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min, max];

  return (
    <SliderPrimitive.Root
      className={cn("data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-2xl bg-text/20 select-none h-1 w-full"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-accent1 select-none h-full"
          />
        </SliderPrimitive.Track>
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            aria-label={thumbLabel}
            aria-valuetext={valueText}
            className="block size-4 shrink-0 rounded-2xl bg-text shadow-md ring-1 ring-accent1/10 select-none transition-[background-color,box-shadow,scale] duration-200 hover:cursor-pointer hover:bg-accent1 hover:ring-4 hover:ring-accent1/30 has-[:focus-visible]:bg-accent1 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-accent1/50 has-[:focus-visible]:scale-125 data-disabled:pointer-events-none data-disabled:opacity-50"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
