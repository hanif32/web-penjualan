export const metadata = {
    title: 'Sign Up | Upple System',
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
