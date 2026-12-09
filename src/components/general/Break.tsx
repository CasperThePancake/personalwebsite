interface Props {
    thickness?: number,
    margin?: number,
}

export const Break = ({thickness=2, margin=10}: Props) => {
    return (
        <div
            className={`w-full bg-black`}
            style={{ height: thickness, marginTop: margin, marginBottom: margin }}
        />
    )
}