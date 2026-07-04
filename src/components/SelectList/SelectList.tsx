type SelectListProps<T> = {
  items: T[];
  renderItem: (item: T) => string;
  onSelect: (item: T) => void;
};

export function SelectList<T>({
  items,
  renderItem,
  onSelect,
}: SelectListProps<T>) {
  return (
    <div>
      {items.map((item, index) => (
        <button key={index} onClick={() => onSelect(item)} type="button">
          {renderItem(item)}
        </button>
      ))}
    </div>
  );
}

export default SelectList;
