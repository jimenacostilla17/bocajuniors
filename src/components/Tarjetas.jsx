import { Card, CardBody, Image, Heading, Stack, Badge } from "@chakra-ui/react";

function Tarjetas({ nombre, posicion, imagen }) {
  return (
    <Card 
      maxW="sm" 
      borderRadius="xl" 
      overflow="hidden"
      boxShadow="lg"
      _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
    >
      
      <Image 
        src={imagen} 
        alt={nombre} 
        h="250px"
        objectFit="cover"
      />

      <CardBody>
        <Stack spacing={3} align="center">
          
          <Heading size="md">{nombre}</Heading>

          <Badge colorScheme="green" fontSize="0.9em">
            {posicion}
          </Badge>

        </Stack>
      </CardBody>

    </Card>
  );
}

export default Tarjetas;