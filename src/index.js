import Server from "./server.js";

import Data from "./DB/database.js";

Data()
  .then(() => {
    Server.listen(process.env.PORT, () => {
      console.log("dartabase connected successfully");
    });
  })
  .catch((error) => {
    console.log("database can't connected", error);
  });
