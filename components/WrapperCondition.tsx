import React from 'react'

type WrapperProps = {
	children: React.ReactNode
	wrapper: (children: React.ReactNode) => JSX.Element
}

const Wrapper = ({ children, wrapper }: WrapperProps) => {
	return wrapper(children)
}

export default Wrapper
