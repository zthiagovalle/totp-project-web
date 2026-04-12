import {
  Badge,
  Flex,
  Heading,
  Icon,
  List,
  Skeleton,
  SkeletonText,
  Text,
  VStack,
} from "@chakra-ui/react";
import { MdAccessTime } from "react-icons/md";
import type { TotpCodeListProps } from "../types";

function formatTime(timestamp: Date): string {
  return timestamp.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

const SKELETON_KEYS = [
  "skeleton-1",
  "skeleton-2",
  "skeleton-3",
  "skeleton-4",
  "skeleton-5",
];

export default function TotpCodeList({
  title,
  codes,
  colorPalette,
}: TotpCodeListProps) {
  return (
    <VStack gap={4} align="center">
      <Heading size="lg">{title}</Heading>
      <List.Root variant="plain" gap={3}>
        {codes.length > 0
          ? codes.map((item) => (
              <List.Item key={item.code} gap={3}>
                <Badge colorPalette={colorPalette} size="md">
                  {item.code}
                </Badge>
                <Flex gap={3} flexDirection="row">
                  <Icon as={MdAccessTime} color={colorPalette} boxSize={6} />
                  <Text fontSize="md" color="gray.600">
                    {formatTime(item.start)} - {formatTime(item.end)}
                  </Text>
                </Flex>
              </List.Item>
            ))
          : SKELETON_KEYS.map((key) => (
              <List.Item key={key} gap={3}>
                <Skeleton height="24px" width="80px" borderRadius="md" />
                <Flex gap={3} flexDirection="row">
                  <Skeleton height="24px" width="24px" borderRadius="full" />
                  <SkeletonText noOfLines={1} width="150px" />
                </Flex>
              </List.Item>
            ))}
      </List.Root>
    </VStack>
  );
}
