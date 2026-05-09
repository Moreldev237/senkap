import axios from "axios"

const API = "http://localhost:8000/api"

export const register = (data) => axios.post(`${API}/register`, data)
export const login = (data) => axios.post(`${API}/login`, data)
export const logout = async () => {
  const token = localStorage.getItem("token")
  try {
    if (token) {
      await axios.post(
        `${API}/logout`,
        {},
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      )
    }
  } finally {
    localStorage.removeItem("token")
  }
}

export const forgotPassword = (email) =>
  axios.post(`${API}/forgot-password`, { email })

export const verifyOTP = (data) =>
  axios.post(`${API}/verify-otp`, data)

export const resetPassword = (data) =>
  axios.post(`${API}/reset-password`, data)

export const getUser = () => {
  const token = localStorage.getItem("token")
  return axios.get(`${API}/user`, {
    headers: {
      Authorization: `Token ${token}`,
    },
  })
}


