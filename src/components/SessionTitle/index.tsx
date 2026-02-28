interface SessionTitleProps{
    title: string
}

export default function SessionTitle({title}: SessionTitleProps) {
  return <h2 className="text-2xl font-medium mt-12">{title}</h2>;
}
