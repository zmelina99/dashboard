export type StatusType = "running" | "completed" | "pending" | "failed";

export type StatusTagProps = {
    status: StatusType;
};



export type ButtonProps = {
    label: string,
    iconName?: string
    border?: boolean
    iconClassName?: string
    action: () => void
}

export type TableHeaderFilter = {
    label: string, 
    action: () => void, 
}

export type TableHeaderProps = {
    title: string, 
    subtitle: string, 
    filters: TableHeaderFilter[]
    buttonLabel?: string
    buttonAction?: () => void, 
    buttonIcon?: string
}