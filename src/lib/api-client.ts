export function useListFavorites() { return { data: [], isLoading: false }; }
export function useGetUserProfile() { return { data: null, isLoading: false }; }
export function useGetSalon() { return { data: null, isLoading: false }; }
export function useListSalonServices() { return { data: [], isLoading: false }; }
export function useListMyBookings() { return { data: [], isLoading: false }; }
export function useGetSalonTimeSlots() { return { data: [], isLoading: false }; }
export function useCreateBooking() { return { mutateAsync: async () => {}, isPending: false }; }
export function useGetBooking() { return { data: null, isLoading: false }; }
export function useListSalons() { return { data: [], isLoading: false }; }
export function useGetWallet() { return { data: null, isLoading: false }; }
export function useListCategories() { return { data: [], isLoading: false }; }
export function useListNearbySalons() { return { data: [], isLoading: false }; }
export function useListTrendingSalons() { return { data: [], isLoading: false }; }
export function useListFeaturedSalons() { return { data: [], isLoading: false }; }
