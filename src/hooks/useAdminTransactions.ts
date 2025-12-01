// src/hooks/useAdminTransactions.ts
import { showToast } from "@/lib";
import { useApiQuery, useApiPagination } from "@/lib/api/hooks";
import { PaginatedResponse } from "@/types/api";
import { apiConfig, buildEndpoint } from "@/lib/api/config";

interface Transaction {
  id: number;
  userName: string;
  coursePurchased: string;
  amount: string;
  status: "Paid" | "Pending" | "Failed";
  date: string;
  paymentMethod?: string;
  transactionRef?: string;
}

// Get all transactions with pagination
export function useAdminTransactions(page: number = 1, limit: number = 6) {
  return useApiPagination<PaginatedResponse<Transaction>>(
    ["admin", "transactions"],
    apiConfig.endpoints.admin.transactions,
    page,
    limit
  );
}

// Get single transaction by ID
export function useAdminTransactionById(id: string) {
  return useApiQuery<Transaction>(
    ["admin", "transaction", id],
    buildEndpoint(apiConfig.endpoints.admin.transactionById, id),
    {
      enabled: !!id,
    }
  );
}

// Get transaction statistics
interface TransactionStats {
  totalRevenue: number;
  paidCount: number;
  pendingCount: number;
  failedCount: number;
}

export function useTransactionStats() {
  return useApiQuery<TransactionStats>(
    ["admin", "transactions", "stats"],
    `${apiConfig.endpoints.admin.transactions}/stats`
  );
}
