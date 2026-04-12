import {
  Clipboard,
  Field,
  IconButton,
  Input,
  InputGroup,
  Progress,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import useTotp from "../hooks/useTotp";
import type { TotpCodeGeneratorProps } from "../types";

export default function TotpCodeGenerator({
  secretKey,
  setSecretKey,
  setTotpCode,
}: TotpCodeGeneratorProps) {
  const { totpCode, timeLeft, hasInvalidSecretKey } = useTotp(secretKey);
  const [inputValue, setInputValue] = useState(secretKey);
  const debouncedValue = useDebounce(inputValue, 300)[0];

  useEffect(() => {
    if (debouncedValue !== secretKey) {
      setSecretKey(debouncedValue);
    }
  }, [debouncedValue, secretKey, setSecretKey]);

  useEffect(() => {
    setTotpCode(totpCode);
  }, [totpCode, setTotpCode]);

  return (
    <VStack w="100%" gap="2">
      <Clipboard.Root maxW="150px" value={totpCode}>
        <Clipboard.Label textStyle="label">TOTP Code</Clipboard.Label>
        <InputGroup
          endElement={
            <Clipboard.Trigger asChild>
              <IconButton
                variant="surface"
                size="xs"
                me="-2"
                disabled={!totpCode}
              >
                <Clipboard.Indicator />
              </IconButton>
            </Clipboard.Trigger>
          }
        >
          <Clipboard.Input asChild disabled={!totpCode}>
            <Input disabled={!totpCode} />
          </Clipboard.Input>
        </InputGroup>
      </Clipboard.Root>

      <Text fontSize="sm" color="gray.500">
        New code in: {timeLeft}s
      </Text>
      <Progress.Root
        value={(timeLeft / 30) * 100}
        max={100}
        size="md"
        minW="150px"
        colorPalette={timeLeft < 10 ? "red" : "blue"}
        striped
        animated
      >
        <Progress.Track>
          <Progress.Range />
        </Progress.Track>
      </Progress.Root>

      <Field.Root maxW="md" invalid={hasInvalidSecretKey}>
        <Field.Label>Secret Key</Field.Label>
        <Input
          placeholder="Enter your secret key"
          size="lg"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
          }}
          maxLength={32}
        />
        <Field.ErrorText>Invalid Secret Key</Field.ErrorText>
        <Field.HelperText>Never share your secret key.</Field.HelperText>
      </Field.Root>
    </VStack>
  );
}
