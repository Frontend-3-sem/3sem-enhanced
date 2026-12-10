// Utils
import formatDate from "@/app/utils/formatDate";
import formatTime from "@/app/utils/formatTime";

// Components
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const EventSelect = ({
  value,
  onSelectChange,
  events,
  describedBy,
  invalid,
}) => {
  return (
    <>
      <Select
        name="eventId"
        id="event-select"
        value={value}
        onValueChange={onSelectChange}
        items={events.map((event) => ({
          value: event.id,
          label: event.title,
          date: event.date,
          open: event.open,
          location: event.location,
        }))}
      >
        <SelectTrigger
          aria-label="Event"
          aria-describedby={describedBy}
          aria-invalid={invalid}
          aria-required="true"
          className="w-full border border-text focus:outline-0 hover:border-accent1 focus:border-accent1 rounded-none text-(length:--fluid-p)"
        >
          <SelectValue placeholder="Choose Event" />
        </SelectTrigger>
        <SelectContent
          className="border border-text focus:outline-0 rounded-none bg-background"
          alignItemWithTrigger={false}
        >
          <SelectGroup className="flex flex-col gap-3 md:gap-4 py-4">
            {events.map((event) => (
              <SelectItem
                className="group focus:border-accent1 rounded-none"
                key={event.id}
                value={event.id}
                label={event.title}
              >
                <div className="group-hover:cursor-pointer pb-3 md:pb-4 group-hover:border-b-form-placeholder border-b border-b-form-placeholder w-full">
                  <p className="group-hover:text-accent1 mb-4">{event.title}</p>
                  <p className="group-hover:text-accent1 text-subtle-text">
                    {formatDate(event.date)} · {formatTime(event.doorsOpen)}
                  </p>
                </div>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </>
  );
};

export default EventSelect;
