import {
	Drawer,
	DrawerBody,
	DrawerCloseButton,
	DrawerContent,
	DrawerOverlay,
	useDisclosure,
	Button,
	Icon,
} from '@chakra-ui/react'
import type { PropsWithChildren } from 'react'
import { FaBars } from 'react-icons/fa6'
import Navbar from './Navbar'

import { MENU_SLUG } from './constants'

type Props = PropsWithChildren<{
	activeTab: keyof typeof MENU_SLUG
}>

const NavbarMobile = ({ activeTab }: Props) => {
	const { isOpen, onOpen, onClose } = useDisclosure({ defaultIsOpen: false })
	return (
		<>
			<Button padding={0} marginY="auto" variant="ghost" onClick={onOpen}>
				<Icon as={FaBars} boxSize={5} />
			</Button>
			<Drawer isOpen={isOpen} placement="right" onClose={onClose}>
				<DrawerOverlay />
				<DrawerContent>
					<DrawerBody padding={0}>
						<DrawerCloseButton />
						<Navbar callback={onClose} activeTab={activeTab} />
					</DrawerBody>
				</DrawerContent>
			</Drawer>
		</>
	)
}

export default NavbarMobile
