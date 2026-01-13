import axios from "axios";

export let requests = [];

export const AxiosInstance = axios.create({
    baseURL: 'https://localhost:7130',
    timeout: 45000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  export const AxiosPost = async (
    url: string,
    payload?: any,
    needAuth: boolean = true
  ) => {
    if (needAuth) {
      const authToken = localStorage.getItem('__AUTH_TOKEN__');
      if (authToken) {
        AxiosInstance.defaults.headers['Authorization'] = `Bearer ${authToken}`;
      }
    }
  
    const response = await AxiosInstance.post(url, payload);
    return response;
  };

export const AxiosGet = async (
  url: any,
  params?: any,
  needAuth: boolean = true
) => {
  if (needAuth) {
    const authToken = localStorage.getItem("__AUTH_TOKEN__");
    AxiosInstance.defaults.headers["Authorization"] = `Bearer ${authToken}`;
  }
  
  if (params === null) {
    return await AxiosInstance.get(url)
      .then((response: any) => {
        return response;
      })
      .catch((error: any) => {});
  } else {
    return await AxiosInstance.get(url, { params: params })
      .then((response: any) => {
        return response;
      })
      .catch((error: any) => {});
  }
};

export const AxiosPut = async (
  url: any,
  payload: any = null,
  needAuth: boolean = true
) => {
  if (needAuth) {
    const authToken = localStorage.getItem("__AUTH_TOKEN__");
    AxiosInstance.defaults.headers["Authorization"] = `Bearer ${authToken}`;
  }

  return await AxiosInstance.put(url, payload)
    .then((response: any) => {
      return response;
    })
    .catch((error: any) => {});
};

export const AxiosDelete = async (
  url: any,
  payload: any = null,
  needAuth: boolean = true
) => {
  if (needAuth) {
    const authToken = localStorage.getItem("__AUTH_TOKEN__");
    AxiosInstance.defaults.headers["Authorization"] = `Bearer ${authToken}`;
  }

  if (payload === null) {
    return await AxiosInstance.delete(url)
      .then((response: any) => {
        return response;
      })
      .catch((error: any) => {});
  } else {
    return await AxiosInstance.delete(url, { data: payload })
      .then((response: any) => {
        return response;
      })
      .catch((error: any) => {});
  }
};

export const AxiosPatch = async (
  url: any,
  payload: any = null,
  needAuth: boolean = true
) => {
  if (needAuth) {
    const authToken = localStorage.getItem("__AUTH_TOKEN__");
    AxiosInstance.defaults.headers["Authorization"] = `Bearer ${authToken}`;
  }

  return await AxiosInstance.patch(url, payload)
    .then((response: any) => {
      return response;
    })
    .catch((error: any) => {});
};