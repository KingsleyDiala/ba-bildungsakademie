import React, { useState } from "react";
import { Modal, Button, Group } from "@mantine/core";

const Thankyou = () => {
  const [opened, setOpened] = useState(true);
  
  return (
    <div>
        <Modal
          opened={opened}
          onClose={() => setOpened(false)}
          title="Introduce yourself!"
        >
          <h2>We've recieved your Request.</h2>
        </Modal>

        <Group position="center">
          <Button onClick={() => setOpened(true)}>Danke</Button>
        </Group>
    </div>
  );
}

export default Thankyou;
