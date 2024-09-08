import { Heading, HeadingProps } from '@chakra-ui/react'
import { PropsWithChildren } from 'react'

const HeadingUnderline = ({
	children,
	...props
}: PropsWithChildren<HeadingProps>) => {
	return (
		<Heading
			as="h2"
			width="fit-content"
			position="relative"
			fontSize={{ base: '2xl', lg: '3xl' }}
			{...props}
			_after={{
				content: '" "',
				width: '85%',
				left: '0',
				right: '0',
				margin: 'auto',
				position: 'absolute',
				height: '4px',
				bottom: -2,
				backgroundColor: 'brand.primary',
				zIndex: 0,
			}}
		>
			{children}
		</Heading>
	)
}

export default HeadingUnderline
