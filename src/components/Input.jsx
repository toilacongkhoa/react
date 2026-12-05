export default function Input({ label, textarea, ref, ...prop }) {
    const classes = "w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"

    return <p className="flex flex-col gap-1 my-4 ">
        <label className="text-sm font-bold uppercase text-slate-500">
            {label}
        </label>
        {textarea ? <textarea ref={ref} className={classes} {...prop} /> : <input ref={ref} className={classes} {...prop} />}
    </p>
}