import type {
	CategoryListResponse,
	ListCategoriesQuery,
	ListOrdersQuery,
	OrderStatus,
} from "@0xc1x/role-commons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	getMe,
	type LoginRequest,
	login,
	logout,
	type RegisterRequest,
	register,
} from "./auth";
import { categoriesApi } from "./categories";
import { offersApi } from "./offers";
import { ordersApi } from "./orders";

export function useAuthUser() {
	return useQuery({
		queryKey: ["auth", "me"],
		queryFn: async () => {
			const res = await getMe();
			return res.user;
		},
		retry: false,
		staleTime: 5 * 60 * 1000,
	});
}

export function useLogin() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (body: LoginRequest) => login(body),
		onSuccess: (data) => {
			queryClient.setQueryData(["auth", "me"], data.user);
		},
	});
}

export function useRegister() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (body: RegisterRequest) => register(body),
		onSuccess: (data) => {
			queryClient.setQueryData(["auth", "me"], data.user);
		},
	});
}

export function useLogout() {
	const queryClient = useQueryClient();
	return () => {
		logout();
		queryClient.clear();
		if (typeof window !== "undefined") {
			window.location.href = "/login";
		}
	};
}

export function useCategoriesList(params?: ListCategoriesQuery) {
	return useQuery({
		queryKey: ["categories", params],
		queryFn: () => categoriesApi.list(params),
		staleTime: 30_000,
	});
}
export function useOffersList(params?: {
	category?: string;
	business_id?: string;
	page?: number;
	limit?: number;
}) {
	return useQuery({
		queryKey: ["offers", params],
		queryFn: () => offersApi.list(params),
		staleTime: 30_000,
	});
}

export function useOffer(id: string) {
	return useQuery({
		queryKey: ["offers", id],
		queryFn: () => offersApi.getById(id),
		enabled: !!id,
	});
}

export function useMyOrders(query?: ListOrdersQuery) {
	return useQuery({
		queryKey: ["orders", query],
		queryFn: () => ordersApi.listMine(query),
		staleTime: 15_000,
	});
}

export function useOrder(id: string) {
	return useQuery({
		queryKey: ["orders", id],
		queryFn: () => ordersApi.getById(id),
		enabled: !!id,
	});
}

export function useCreateOrder() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (body: { offer_id: string; coupon_code?: string }) =>
			ordersApi.create(body),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["orders"] });
		},
	});
}

export function useUpdateOrderStatus() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({
			id,
			status,
			reason,
		}: {
			id: string;
			status: OrderStatus;
			reason?: string;
		}) => ordersApi.updateStatus(id, { status, reason }),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["orders"] });
		},
	});
}
