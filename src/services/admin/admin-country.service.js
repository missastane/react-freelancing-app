
import api from "../../api/axios";

const adminCountryPrefix = "/admin/locale/country";

// Get paginated countries
export const getAdminCountries = async (
    page = 1,
    perPage = 15,
    search = ""
) => {
    const response = await api.get(adminCountryPrefix, {
        params: {
            page,
            per_page: perPage,
            search,
        },
    });

    return response.data;
};

// Get active countries for select options
export const getAdminCountryOptions = async () => {
    const response = await api.get(
        `${adminCountryPrefix}/options`
    );

    return response.data;
};

// Get country details
export const getAdminCountry = async (countryId) => {
    const response = await api.get(
        `${adminCountryPrefix}/show/${countryId}`
    );

    return response.data;
};

// Create country
export const createAdminCountry = async (data) => {
    const response = await api.post(
        `${adminCountryPrefix}/store`,
        data
    );

    return response.data;
};

// Update country
export const updateAdminCountry = async (countryId, data) => {
    const response = await api.put(
        `${adminCountryPrefix}/update/${countryId}`,
        data
    );

    return response.data;
};

// Toggle country activation
export const toggleAdminCountryActivation = async (countryId) => {
    const response = await api.patch(
        `${adminCountryPrefix}/toggle-activation/${countryId}`
    );

    return response.data;
};


