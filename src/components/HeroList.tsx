import { ReactNode } from "react"

type HeroListProps<T> = {
    items: T[],
    renderItem: (item: T) => React.ReactNode

}


export function HeroList<T> ({items , renderItem}: HeroListProps<T>) {
    return (
        <ul>
            {items.map((item , index) => (
                <li key={index}>
                    {renderItem(item)}
                </li>
            ))}
        </ul>
    )
}
