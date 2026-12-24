import { RestClientV3 } from 'bitget-api';
// or, if require is preferred:
// const { RestClientV3 } = require('bitget-api');

const client = new RestClientV3();

client
  .getAnnouncements({ language: 'en_US' })
  .then(({ data }) => {
    console.log(data.list);
    console.log('Next cursor', data.cursor);
  })
  .catch((error) => {
    console.error(error);
  });
