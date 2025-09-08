export const metadata = {
    title: 'Login | Upple System',
    description: 'Praktikum Hanif Dzakwan',
}

type PropsLayout = {
    children: React.ReactNode
}

const RootLayout = ({ children }: PropsLayout) => {
    return (
        <div>{children}</div>
    )
}

export default RootLayout
