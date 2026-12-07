'use client';

import clsx from "clsx";
import { ReadonlyURLSearchParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import DualRangeSlider from "../ui/DualRangeSlider";
import { FilterConfig, ListFilterConfig, RangeFilterConfig } from "@/app/types/filter";
import TagList from "./pill";


function useFilterParam(filterName: string) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const param = filterName;

  const values = searchParams.getAll(param);

  function setValues(nextValues: string[]) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(param);
    nextValues.forEach((value) => params.append(param, value));
    params.set("page", "1");

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return { values, setValues };
}


export function getActivePills(
  filters: FilterConfig[],
  searchParams: ReadonlyURLSearchParams
): ActivePill[] {
  return filters.flatMap((filter) => {
    console.log(filter)

    if (filter.type === "range") {
        const minKey = `${filter.key}_min`;
        const maxKey = `${filter.key}_max`;
        const min = searchParams.get(minKey);
        const max = searchParams.get(maxKey);

        if (min === null && max === null) return [];

        const display =
            min === null ? `hasta $${max}` :
            max === null ? `desde $${min}` :
            `$${min}–$${max}`;

        return [{
            filterKey: filter.key,
            value: display,
            label: `${filter.label}: ${display}`,
            paramKeys: [minKey, maxKey],
        }];
    }
    const selectedValues = searchParams.getAll(filter.key);
    
    console.log(selectedValues);
    return selectedValues.map((val) => {
      const displayValue =
        filter.type === "list"
          ? filter.options.find((opt) => opt.key === val)?.label ?? val
          : val;

      return {
        filterKey: filter.key,
        value: val,
        label: `${filter.label}: ${displayValue}`,
      };
    });
  });
}

export function FilterList({filter}: {filter: ListFilterConfig}) {
    const { values, setValues } = useFilterParam(filter.key.toString());
    const options = Array.isArray(filter.options) ? filter.options : [];
    const handleSelect = (value: string) => {
        if (filter.multiple) {
            if (values.includes(value)) {
                setValues(values.filter((v) => v !== value));
            } else {
                setValues([...values, value]);
            }
        } else 
            setValues(values.length && values[0] == value ? [] : [value]);
    }
    return (<div className="flex flex-wrap gap-2 lg:flex-col">
        {
            options.map((value) => {
                return filter.style == 'list' ?(<div key={value.key} className="flex items-center gap-2 text-sm">
                    {
                    <button 
                        className={clsx("min-h-9 w-full rounded-lg bg-gray-100 px-3 py-1.5 text-left wrap-anywhere", values?.includes(value.key) && "bg-primary text-white")}
                        onClick={() => handleSelect(value.key)}>
                        {value.label}
                    </button>
                    }
                </div>) :
                (<div key={value.key} className="flex items-center gap-2 text-sm">
                        <button className={clsx("min-h-9 max-w-full rounded-full bg-gray-100 px-3 py-1.5 text-left wrap-anywhere", values?.includes(value.key) && "bg-primary text-white")} onClick={() => handleSelect(value.key)}>
                            {value.label}
                        </button>
                    </div>)
            })
        }
            </div>)
}



export function FilterRange({ filter }: { filter: RangeFilterConfig }) {

  const min = filter.min ?? 0;
  const max = filter.max ?? 1000;
  const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();
  const { values:minValues, setValues:setMin } = useFilterParam(`${filter.key.toString()}_min`);
  const { values:maxValues, setValues:setMax } = useFilterParam(`${filter.key.toString()}_max`);
    let start = Number(minValues);
    let end = Number(maxValues);
    const [minValue, setMinValue] = useState(min);
    const [maxValue, setMaxValue] = useState(max);


  function commit(min:number, max:number) {
    const params = new URLSearchParams(searchParams.toString());

    params.set(`${filter.key}_min`, String(min));
    params.set(`${filter.key}_max`, String(max));
    params.set("page", "1");

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function handleRange(newStart: number, newEnd:number){
    const clamp = (value: number, lower: number, upper: number) =>
      Math.min(Math.max(value, lower), upper);
    const nextMin = clamp(newStart, min, max - 1);
    const nextMax = clamp(newEnd, nextMin + 1, max);
    const nextStart = clamp(start, nextMin, nextMax - 1);
    const nextEnd = clamp(end, nextStart + 1, nextMax);

    setMinValue(nextMin);
    setMaxValue(nextMax);
    // setValues([`${nextStart}-${nextEnd}`]);

  }

  return (
    <div className="flex flex-col">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
            <input type="number" className="w-full min-w-0 px-2 py-2 text-base border border-gray-300
            rounded-lg focus:outline-none focus:ring-2 
            focus:ring-[#D4516A]" onChange={e =>handleRange(Number(e.target.value),maxValue)} value={minValue} ></input>
            <p className="mx-auto">-</p>
            <input type="number" className="w-full min-w-0 px-2 py-2 text-base border
            border-gray-300 rounded-lg focus:outline-none focus:ring-2 
            focus:ring-[#D4516A]" onChange={e =>handleRange(minValue,Number(e.target.value))} value={maxValue}></input>
        </div>
        <DualRangeSlider min={minValue} max={maxValue} step={1} onChange={commit} start={start} end={end}></DualRangeSlider>
    </div>
    
  );
}

export function FilterInput({filter}: {filter: FilterConfig;}) {
    let inputElement;
    switch(filter.type) {
        case "list":
            inputElement = <FilterList filter={filter}/>;
            break;
        case 'range':
            inputElement = <FilterRange filter={filter}/>;
            break;
        default:
            inputElement = <div>Unsupported filter type</div>;
            break;
    }
    return (<div className="flex flex-col gap-2">
                <label htmlFor={`filter-${filter.key}`} className="text-xs font-bold text-gray-700">{filter.label}</label>    
                {inputElement}
            </div>)
}

export default function Filter({ className, filters }: { className?: string, filters: FilterConfig[] }) {
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();
    const activeCount = getActivePills(filters,searchParams).length;
    function deleteFilters(){
        const params = new URLSearchParams();
        params.set("page","1")
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }

    return (<div className={` ${className || ''}`}> 
                <div className="grid gap-4 rounded-3xl bg-white p-4 shadow-md sm:grid-cols-2 sm:p-5 lg:max-h-[calc(100dvh-6rem)] lg:grid-cols-1 lg:overflow-y-auto">
                    <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-2 lg:col-span-1">
                        <h3 className="text-xl font-bold text-gray-800">Filters</h3>
                        <button className="text-primary text-xs my-auto cursor-pointer" type="button" onClick={deleteFilters}> Borrar filtros {activeCount > 0 && `(${activeCount})`}</button>
                    </div>
                    {filters.map((filter) => {
                        return (<FilterInput filter={filter} key={filter.key}></FilterInput>)
                    })}
                </div>
            </div>)
}


type ActivePill = {
  filterKey: string;
  value: string;
  label: string;
  paramKeys? : string[]
};

export function FilterPills({filters, className}: {filters: FilterConfig[], className: string}){
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();
    const activePills : ActivePill[] = getActivePills(filters,searchParams);
    if (activePills.length === 0) return <div className={className}></div>;
    function removeFilter(pill: ActivePill) {
        const params = new URLSearchParams(searchParams.toString());
        if (pill.paramKeys) {
          pill.paramKeys.forEach((key) => params.delete(key));
        } else {
            params.delete(pill.filterKey, pill.value);
        }

        params.set("page", "1");
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
        const remaining = params.getAll(pill.filterKey).filter((v) => v !== pill.value);
        params.delete(pill.filterKey);
        remaining.forEach((v) => params.append(pill.filterKey, v));
        params.set("page", "1");
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }
    return (
        <>
            <p className="shrink-0">Filtros activos:</p>
            <TagList items={activePills} getKey={(filter)=> `${filter.filterKey}_${filter.value}`} 
            getLabel={(filter)=>filter.label} variant="primary" onRemove={removeFilter}
            className={`${className}`} wrap={false}>

            </TagList>
        </>)

}
