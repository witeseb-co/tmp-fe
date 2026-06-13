"use client";

import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
} from "@chakra-ui/react";
import Image from "next/image";
import type { PopupBanner } from "@/libs/strapi";

/**
 * Landing popup shown on every home visit when a popup image is set in Strapi.
 * Closes via the top-right icon, an overlay (outside) click, or Esc.
 * Renders nothing when there is no popup image.
 */
export const HomePopup = ({ popup }: { popup: PopupBanner | null }) => {
  // Open immediately on mount; this component only renders when an image exists.
  const { isOpen, onClose } = useDisclosure({ defaultIsOpen: true });

  if (!popup) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered closeOnOverlayClick>
      <ModalOverlay bg="blackAlpha.700" />
      <ModalContent
        bg="transparent"
        boxShadow="none"
        maxW={{ base: "95vw", md: "min(720px, 95vw)" }}
        w="fit-content"
        my="auto"
        overflow="visible"
      >
        <ModalCloseButton
          color="white"
          bg="blackAlpha.700"
          rounded="full"
          top={2}
          right={2}
          zIndex={2}
          _hover={{ bg: "blackAlpha.800" }}
          aria-label="ปิด"
        />
        <ModalBody p={0} display="flex" justifyContent="center">
          <Image
            src={popup.image.url}
            width={popup.image.width}
            height={popup.image.height}
            alt={popup.alt || "popup"}
            quality={99}
            priority
            sizes="(max-width: 768px) 95vw, 720px"
            style={{
              width: "auto",
              height: "auto",
              maxWidth: "100%",
              maxHeight: "85vh",
              borderRadius: 8,
              display: "block",
            }}
          />
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
