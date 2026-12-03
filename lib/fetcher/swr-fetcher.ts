import httpRequest from "../http-request/axios-http-request";

const Fetcher = async ([url, params]: [string, Record<string, unknown>]) => {
  const { data } = await httpRequest.get(url, {
    params,
  });

  return data;
};

export default Fetcher;
