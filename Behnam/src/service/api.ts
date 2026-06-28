import axios from "axios";
// login
export const postLogin = async (payload: any) => {
  let response = null;
  let loading = true;
  try {
    response = await axios.post(`/auth/account/login`, payload);
  } catch (error) {
    console.error("Error in postLogin:", error);
  } finally {
    loading = false;
  }
  return { response, loading };
};

// yacht
export const getYacht = async (payload: any) => {
  try {
    return await axios.get(`/yacht`, { params: payload });
  } catch (error) {
    console.error("Error in getYacht:", error);
  }
};

export const getYachtProperty = async () => {
  try {
    return await axios.get(`/yacht/property`);
  } catch (error) {
    console.error("Error in  getYachtProperty:", error);
  }
};
export const postYachtProperty = async (payload: any) => {
  try {
    return await axios.post(`/yacht/property`, payload);
  } catch (error) {
    console.error("Error in  postYachtProperty:", error);
  }
};
export const getYachtPropertyId = async (payload: any) => {
  try {
    return await axios.get(`/yacht/property/${payload.id}`);
  } catch (error) {
    console.error("Error in deleteYachtProperty:", error);
  }
};
export const deleteYachtProperty = async (payload: any) => {
  try {
    return await axios.delete(`/yacht/property/${payload}`);
  } catch (error) {
    console.error("Error in deleteYachtProperty:", error);
  }
};
export const getYachtAddon = async () => {
  try {
    return await axios.get(`/yacht/addon`);
  } catch (error) {
    console.error("Error in  getYachtAddon:", error);
  }
};
export const postYachtAddon = async (payload: any) => {
  try {
    return await axios.post(`/yacht/addon`, payload);
  } catch (error) {
    console.error("Error in  postYachtAddon:", error);
  }
};
export const putYachtProperty = async (payload: any) => {
  try {
    return await axios.put(`/yacht/addon/${payload.id}`, payload);
  } catch (error) {
    console.error("Error in  putYachtAddon:", error);
  }
};
export const putYachtAddon = async (payload: any) => {
  try {
    return await axios.put(`/yacht/addon/${payload.id}`, payload);
  } catch (error) {
    console.error("Error in  putYachtAddon:", error);
  }
};
export const getYachtAddonId = async (payload: any) => {
  try {
    return await axios.get(`/yacht/addon/${payload.id}`);
  } catch (error) {
    console.error("Error in deleteYachtAddon:", error);
  }
};
export const deleteYachtAddon = async (payload: any) => {
  try {
    return await axios.delete(`/yacht/addon/${payload}`);
  } catch (error) {
    console.error("Error in deleteYachtAddon:", error);
  }
};

export const deleteYacht = async (payload: any) => {
  try {
    return await axios.delete(`/yacht/${payload}`);
  } catch (error) {
    console.error("Error in deleteYacht:", error);
  }
};

export const getYachtId = async (payload: any) => {
  try {
    return await axios.get(`/yacht/${payload.id}`);
  } catch (error) {
    console.error("Error in getYachtId:", error);
  }
};

// calendar
export const getAvailableTime = async (payload: any) => {
  let response = null;
  let loading;
  try {
    response = await axios.get(`/yacht/${payload.id}/available/time`, {
      params: payload,
    });
  } catch (error) {
    console.error("Error in getAvailableTime:", error);
  } finally {
    loading = false;
  }
  return { response, loading };
};
// available time
export const getAvailable = async (payload: any) => {
  let response = null;
  let loading;
  try {
    response = await axios.get(`/yacht/${payload.id}/available`, {
      params: payload,
    });
  } catch (error) {
    console.error("Error in getAvailable:", error);
  } finally {
    loading = false;
  }
  return { response, loading };
};
export const postAvailable = async (payload: any) => {
  let response = null;
  let loading;
  try {
    response = await axios.post(`/yacht/${payload.yachtId}/available`, payload);
  } catch (error) {
    console.error("Error in postAvailable:", error);
  } finally {
    loading = false;
  }
  return { response, loading };
};
export const putAvailable = async (payload: any) => {
  let response = null;
  let loading;
  try {
    response = await axios.put(
      `/yacht/${payload.yachtId}/available/${payload.id}`,
      payload,
    );
  } catch (error) {
    console.error("Error in putAvailable:", error);
  } finally {
    loading = false;
  }
  return { response, loading };
};
export const deleteAvailable = async (payload: any) => {
  let response = null;
  let loading;
  try {
    response = await axios.delete(
      `/yacht/${payload.yachtId}/available/${payload.id}`,
    );
  } catch (error) {
    console.error("Error in deleteAvailable:", error);
  } finally {
    loading = false;
  }
  return { response, loading };
};
export const getAvailableId = async (payload: any) => {
  let response = null;
  let loading;
  try {
    response = await axios.get(
      `/yacht/${payload.yachtId}/available/${payload.id}`,
      {
        params: payload,
      },
    );
  } catch (error) {
    console.error("Error in getAvailableId:", error);
  } finally {
    loading = false;
  }
  return { response, loading };
};

// user id
export const getUserId = async (payload: any) => {
  try {
    return await axios.get(`/account/${payload.id}`);
  } catch (error) {
    console.error("Error in getUserId:", error);
  }
};
