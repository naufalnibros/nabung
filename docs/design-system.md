# Nabung — Design System Documentation

> Dokumentasi lengkap design system, komponen UI, halaman, dan arsitektur teknis aplikasi **Nabung** — aplikasi pencatatan keuangan pribadi *mobile-first*.

---

## Daftar Isi

1. [Prinsip Desain](#1-prinsip-desain)
2. [Fondasi Visual (Design Tokens)](#2-fondasi-visual-design-tokens)
   - [Warna](#21-warna)
   - [Tipografi](#22-tipografi)
   - [Border Radius](#23-border-radius)
   - [Shadow / Elevation](#24-shadow--elevation)
   - [Spacing & Layout](#25-spacing--layout)
   - [Animasi & Transisi](#26-animasi--transisi)
3. [Arsitektur Teknis](#3-arsitektur-teknis)
   - [Struktur Folder](#31-struktur-folder)
   - [TypeScript Types](#32-typescript-types)
   - [Utility Functions](#33-utility-functions)
   - [Mock API Layer](#34-mock-api-layer)
   - [Pinia Stores](#35-pinia-stores)
   - [Vue Router](#36-vue-router)
4. [Layout & Navigasi](#4-layout--navigasi)
   - [AppShell](#41-appshell)
   - [Bottom Navigation Bar](#42-bottom-navigation-bar)
   - [FAB (Floating Action Button)](#43-fab-floating-action-button)
5. [Halaman (Views)](#5-halaman-views)
   - [Dashboard](#51-dashboard--beranda)
   - [Transaksi](#52-transaksi)
   - [Anggaran (Budget)](#53-anggaran-budget)
   - [Detail Anggaran](#54-detail-anggaran)
   - [Tabungan (Savings)](#55-tabungan-savings)
   - [Detail Tabungan](#56-detail-tabungan)
   - [Laporan (Reports)](#57-laporan-reports)
6. [Komponen](#6-komponen)
   - [TransactionItem](#61-transactionitem)
   - [BudgetCard](#62-budgetcard)
   - [GoalCard](#63-goalcard)
   - [CashFlowChart](#64-cashflowchart)
   - [AddTransactionSheet](#65-addtransactionsheet)
   - [CreateBudgetSheet](#66-createbudgetsheet)
   - [CreateGoalModal](#67-creategoalmodal)
   - [TopUpSheet](#68-topupsheet)
7. [Pola UI Reusable](#7-pola-ui-reusable)
   - [Bottom Sheet](#71-bottom-sheet)
   - [Modal Dialog](#72-modal-dialog)
   - [Progress Bar](#73-progress-bar)
   - [Form & Validasi Inline](#74-form--validasi-inline)
   - [Toggle Switch](#75-toggle-switch)
   - [Badge / Lozenge](#76-badge--lozenge)
   - [Empty State](#77-empty-state)
8. [Data Mock & Seed](#8-data-mock--seed)
9. [Aksesibilitas & Mobile UX](#9-aksesibilitas--mobile-ux)

---

## 1. Prinsip Desain

Nabung mengikuti filosofi **iOS/Apple-first** dengan pendekatan *mobile-first*. Semua keputusan desain didasarkan pada tiga pilar:

| Pilar | Deskripsi |
|---|---|
| **Kesederhanaan Fungsional** | Setiap aksi utama (catat transaksi) dapat diselesaikan < 10 detik |
| **Kolaborasi Finansial** | Shared budget & shared savings goal yang dapat diakses banyak pengguna |
| **Keterbacaan Data** | Laporan visual yang ringkas dan dapat diekspor |

### Aturan Desain Absolut

- **Max width konten:** `max-w-md` (430px) — selalu terpusat di layar
- **Warna semantik transaksi:** income → `emerald`, expense → `red`, transfer → `indigo`
- **Overlay (sheet, modal):** selalu menggunakan `Teleport to="body"` agar tidak terblokir z-index
- **Validasi form:** selalu inline, tidak menunggu submit
- **Tidak boleh** menggunakan inline style untuk warna — gunakan Tailwind class atau CSS variable
- **Bottom nav bar height:** 56px + safe-area-inset

---

## 2. Fondasi Visual (Design Tokens)

Semua token didefinisikan di `tailwind.config.js` dalam blok `theme.extend`.

### 2.1 Warna

#### Palet Primer (Sky Blue)
Digunakan untuk elemen interaktif utama: tombol, link, indikator aktif.

| Token | Hex | Penggunaan |
|---|---|---|
| `primary-50` | `#f0f9ff` | Background ring / hover ringan |
| `primary-100` | `#e0f2fe` | Focus ring background |
| `primary-200` | `#bae6fd` | Border hover |
| `primary-300` | `#7dd3fc` | — |
| `primary-400` | `#38bdf8` | Focus border |
| `primary-500` | `#0ea5e9` | Progress bar default, indicator aktif |
| `primary-600` | `#0284c7` | **Tombol utama**, FAB, ikon aktif nav |
| `primary-700` | `#0369a1` | Gradient header (dari) |
| `primary-800` | `#075985` | — |
| `primary-900` | `#0c4a6e` | Teks di atas background gelap |

#### Warna Semantik
| Token | Hex | Konteks |
|---|---|---|
| `income` | `#10b981` | Semua pemasukan (emerald-500) |
| `expense` | `#ef4444` | Semua pengeluaran (red-500) |
| `transfer` | `#6366f1` | Transfer antar rekening (indigo-500) |
| `saving` | `#f59e0b` | Target tabungan (amber-500) |

#### Surface Colors
| Token | Hex | Penggunaan |
|---|---|---|
| `surface` | `#ffffff` | Background kartu, sheet, modal |
| `surface-secondary` | `#f8fafc` | Background halaman sekunder |
| `surface-tertiary` | `#f1f5f9` | Background input field |

#### Warna Teks (Tailwind default, bukan custom)
| Class | Penggunaan |
|---|---|
| `text-slate-900` | Judul, teks utama |
| `text-slate-800` | Teks konten utama dalam kartu |
| `text-slate-700` | Teks sekunder |
| `text-slate-500` | Label, placeholder |
| `text-slate-400` | Teks tersier, hint, metadata |
| `text-slate-300` | Placeholder input |

#### Progress Bar Colors (Dinamis berdasarkan persen)
Dihasilkan oleh `getProgressColor(percent)` di `src/lib/utils.ts`:
| Kondisi | Class | Warna |
|---|---|---|
| `percent < 75` | `bg-primary-500` | Biru — aman |
| `75 ≤ percent < 90` | `bg-amber-500` | Kuning — peringatan |
| `percent ≥ 90` | `bg-red-500` | Merah — kritis |

#### Budget Status Badge Colors
Dihasilkan oleh `getBudgetStatusColor(percent)` di `src/lib/utils.ts`:
| Kondisi | Class | Arti |
|---|---|---|
| `percent < 80` | `text-emerald-600 bg-emerald-50` | Aman |
| `80 ≤ percent < 100` | `text-amber-600 bg-amber-50` | Hampir habis |
| `percent ≥ 100` | `text-red-600 bg-red-50` | Melebihi limit |

---

### 2.2 Tipografi

Font stack mengutamakan sistem iOS/macOS:

```
-apple-system, BlinkMacSystemFont, SF Pro Display, Segoe UI, sans-serif
```

| Penggunaan | Class Tailwind | Keterangan |
|---|---|---|
| Judul halaman | `text-xl font-bold text-slate-900` | 20px, bold |
| Section heading | `font-semibold text-slate-800` | 16px, semibold |
| Nama item kartu | `text-sm font-semibold text-slate-800` | 14px, semibold |
| Teks konten | `text-sm text-slate-800` | 14px, regular |
| Teks sekunder | `text-xs text-slate-500` | 12px, regular |
| Label form | `text-xs font-medium text-slate-500` | 12px, medium |
| Metadata/timestamp | `text-[10px] text-slate-400` | 10px, kecil |
| Jumlah uang besar | `text-3xl font-bold tracking-tight` | 30px, di header dashboard |
| Jumlah uang kartu | `text-2xl font-bold` | 24px, di detail |
| Label nav bottom | `text-[10px] font-medium leading-tight` | 10px, nav bar |

---

### 2.3 Border Radius

| Token | Value | Penggunaan |
|---|---|---|
| `rounded-ios` | `12px` | Input field, select, pill kecil |
| `rounded-ios-lg` | `16px` | Tombol CTA, bottom sheet form |
| `rounded-ios-xl` | `20px` | Kartu (card), panel section |
| `rounded-full` | (Tailwind default) | Avatar, badge, progress track, FAB |
| `rounded-t-2xl` | `16px` atas saja | Bottom sheet container |
| `rounded-2xl` | (Tailwind default) | Modal dialog |
| `rounded-xl` | (Tailwind default) | Tab toggle background, nav item hover |

---

### 2.4 Shadow / Elevation

| Token | Value | Penggunaan |
|---|---|---|
| `shadow-ios-card` | `0 2px 12px rgba(0,0,0,0.08)` | Semua kartu konten |
| `shadow-ios-sheet` | `0 -4px 24px rgba(0,0,0,0.12)` | Bottom sheet container |
| `shadow-ios-nav` | `0 -1px 0 rgba(0,0,0,0.1)` | Bottom navigation bar |
| FAB shadow (inline) | `0 4px 20px rgba(2,132,199,0.4)` | Floating action button |
| Savings CTA (inline) | `0 4px 16px rgba(245,158,11,0.35)` | Tombol Tambah Dana |

> **Aturan:** Jangan naikkan shadow melebihi `shadow-ios-card` untuk kartu biasa. Gunakan inline style hanya untuk shadow FAB dan CTA berwarna.

---

### 2.5 Spacing & Layout

| Konteks | Value |
|---|---|
| Horizontal padding halaman | `px-5` (20px) |
| Padding atas header (safe area) | `pt-12` (48px) |
| Gap antar kartu dalam list | `space-y-2` atau `space-y-3` |
| Gap antar section | `mb-4` atau `mb-6` |
| Padding dalam kartu | `p-4` (16px) |
| Padding dalam sheet/modal | `px-5 py-4` |
| Bottom padding konten (di atas nav) | `pb-20` (80px) pada main scroll |

---

### 2.6 Animasi & Transisi

#### Fade (Transisi antar halaman — `AppShell`)
```css
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to { opacity: 0; }
```

#### Sheet (Bottom Sheet slide-up)
```css
.sheet-enter-active,
.sheet-leave-active {
  transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}
.sheet-enter-from,
.sheet-leave-to {
  transform: translateX(-50%) translateY(100%);
}
```
> Easing `cubic-bezier(0.32, 0.72, 0, 1)` meniru spring animation iOS.

#### Modal (Scale + fade)
```css
.modal-enter-active,
.modal-leave-active {
  transition: all 0.25s cubic-bezier(0.32, 0.72, 0, 1);
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: translateY(-50%) scale(0.95);
}
```

#### Backdrop (Overlay gelap)
```css
.backdrop-enter-active,
.backdrop-leave-active {
  transition: opacity 0.3s ease;
}
.backdrop-enter-from,
.backdrop-leave-to { opacity: 0; }
```

#### Progress Bar
Semua progress bar menggunakan `transition-all duration-700` untuk animasi pengisian yang halus saat data dimuat.

#### Icon aktif di nav
`transition-transform duration-200` dengan `scale-110` saat tab aktif.

---

## 3. Arsitektur Teknis

### 3.1 Struktur Folder

```
src/
├── App.vue                    # Root component — hanya berisi <RouterView />
├── main.ts                    # Entry point: createApp, Pinia, Router, style.css
├── style.css                  # @tailwind directives + global base styles
│
├── types/
│   └── index.ts               # Semua TypeScript interface & type alias
│
├── lib/
│   ├── api.ts                 # Mock API layer (semua I/O ke sini)
│   └── utils.ts               # Pure utility functions
│
├── mocks/
│   ├── data.ts                # Seed data: wallets, transactions, budgets, goals
│   └── categories.ts          # Seed data: daftar kategori
│
├── router/
│   └── index.ts               # Konfigurasi Vue Router (lazy-loaded routes)
│
├── stores/
│   ├── transactions.ts        # Pinia store untuk transaksi
│   ├── wallets.ts             # Pinia store untuk dompet
│   ├── budgets.ts             # Pinia store untuk anggaran
│   ├── savings.ts             # Pinia store untuk tabungan
│   └── categories.ts          # Pinia store untuk kategori
│
├── components/
│   ├── layout/
│   │   └── AppShell.vue       # Shell utama: nav bar + FAB + RouterView
│   ├── transactions/
│   │   ├── TransactionItem.vue        # Satu baris transaksi
│   │   └── AddTransactionSheet.vue    # Bottom sheet catat transaksi
│   ├── budget/
│   │   ├── BudgetCard.vue             # Kartu anggaran dengan progress
│   │   └── CreateBudgetSheet.vue      # Bottom sheet buat anggaran
│   ├── savings/
│   │   ├── GoalCard.vue               # Kartu target tabungan
│   │   ├── CreateGoalModal.vue        # Modal buat target tabungan
│   │   └── TopUpSheet.vue             # Bottom sheet top-up tabungan
│   ├── charts/
│   │   └── CashFlowChart.vue          # Bar chart arus kas
│   └── ui/                            # (Reserved untuk komponen primitif)
│
└── views/
    ├── DashboardView.vue              # Beranda — ringkasan semua modul
    ├── transactions/
    │   └── TransactionsView.vue       # Daftar & filter transaksi
    ├── budget/
    │   ├── BudgetView.vue             # Daftar anggaran personal & shared
    │   └── BudgetDetailView.vue       # Detail satu anggaran
    ├── savings/
    │   ├── SavingsView.vue            # Daftar target tabungan
    │   └── SavingsDetailView.vue      # Detail satu target + riwayat setoran
    └── reports/
        └── ReportsView.vue            # Dashboard laporan & ekspor
```

---

### 3.2 TypeScript Types

Semua tipe didefinisikan di `src/types/index.ts`.

#### Type Aliases (String Literals)

| Nama | Nilai |
|---|---|
| `TransactionType` | `'income' \| 'expense' \| 'transfer'` |
| `BudgetPeriod` | `'monthly' \| 'weekly'` |
| `BudgetRole` | `'owner' \| 'member'` |
| `GoalStatus` | `'active' \| 'completed' \| 'withdrawn'` |
| `WalletType` | `'cash' \| 'bank' \| 'ewallet' \| 'investment'` |

#### Interface `User`
| Field | Type | Deskripsi |
|---|---|---|
| `id` | `string` | ID unik |
| `name` | `string` | Nama lengkap |
| `email` | `string` | Email |
| `avatarUrl?` | `string` | URL foto profil (opsional) |
| `createdAt` | `string` | ISO date string |

#### Interface `Wallet`
| Field | Type | Deskripsi |
|---|---|---|
| `id` | `string` | ID unik |
| `name` | `string` | Nama dompet (BCA, GoPay, dll.) |
| `type` | `WalletType` | Jenis dompet |
| `balance` | `number` | Saldo saat ini (IDR) |
| `currency` | `string` | Kode mata uang (`'IDR'`) |
| `color` | `string` | Hex color untuk UI |
| `icon` | `string` | Emoji ikon |
| `isDefault` | `boolean` | Apakah dompet default |

#### Interface `Category`
| Field | Type | Deskripsi |
|---|---|---|
| `id` | `string` | ID unik |
| `name` | `string` | Nama kategori |
| `icon` | `string` | Emoji ikon |
| `color` | `string` | Hex color |
| `type` | `TransactionType \| 'both'` | Jenis yang bisa digunakan |

#### Interface `Transaction`
| Field | Type | Wajib | Deskripsi |
|---|---|---|---|
| `id` | `string` | ✓ | ID unik |
| `type` | `TransactionType` | ✓ | income / expense / transfer |
| `amount` | `number` | ✓ | Nominal (IDR) |
| `categoryId` | `string` | ✓ | Referensi ke `Category.id` |
| `walletId` | `string` | ✓ | Rekening sumber |
| `toWalletId?` | `string` | — | Rekening tujuan (hanya transfer) |
| `description` | `string` | ✓ | Keterangan transaksi |
| `date` | `string` | ✓ | Format `YYYY-MM-DD` |
| `attachmentUrl?` | `string` | — | URL foto struk |
| `isRecurring?` | `boolean` | — | Apakah berulang |
| `recurringId?` | `string` | — | ID jadwal berulang |
| `sharedBudgetId?` | `string` | — | Referensi ke shared budget |
| `createdBy` | `string` | ✓ | `User.id` pembuat |
| `createdAt` | `string` | ✓ | ISO timestamp |

#### Interface `Budget`
| Field | Type | Wajib | Deskripsi |
|---|---|---|---|
| `id` | `string` | ✓ | ID unik |
| `name` | `string` | ✓ | Nama anggaran |
| `categoryId` | `string` | ✓ | Kategori terkait |
| `limit` | `number` | ✓ | Batas pengeluaran (IDR) |
| `spent` | `number` | ✓ | Total terpakai (IDR) |
| `period` | `BudgetPeriod` | ✓ | monthly / weekly |
| `startDate` | `string` | ✓ | `YYYY-MM-DD` |
| `endDate` | `string` | ✓ | `YYYY-MM-DD` |
| `isShared` | `boolean` | ✓ | Apakah anggaran bersama |
| `members?` | `BudgetMember[]` | — | Anggota (hanya shared) |
| `ownerId` | `string` | ✓ | `User.id` pemilik |
| `color` | `string` | ✓ | Hex color |
| `createdAt` | `string` | ✓ | ISO timestamp |

#### Interface `BudgetMember`
| Field | Type | Deskripsi |
|---|---|---|
| `userId` | `string` | Referensi ke `User.id` |
| `name` | `string` | Nama anggota |
| `avatarUrl?` | `string` | Foto profil |
| `role` | `BudgetRole` | `'owner'` atau `'member'` |
| `totalSpent` | `number` | Total kontribusi pengeluaran |

#### Interface `SavingsGoal`
| Field | Type | Wajib | Deskripsi |
|---|---|---|---|
| `id` | `string` | ✓ | ID unik |
| `name` | `string` | ✓ | Nama target |
| `targetAmount` | `number` | ✓ | Nominal target (IDR) |
| `currentAmount` | `number` | ✓ | Terkumpul saat ini (IDR) |
| `deadline` | `string` | ✓ | `YYYY-MM-DD` |
| `walletId` | `string` | ✓ | Rekening sumber setoran |
| `note?` | `string` | — | Catatan motivasi |
| `status` | `GoalStatus` | ✓ | active / completed / withdrawn |
| `isShared` | `boolean` | ✓ | Kolaboratif |
| `members?` | `{userId, name, avatarUrl?}[]` | — | Anggota (hanya shared) |
| `contributions` | `GoalContribution[]` | ✓ | Riwayat setoran |
| `createdAt` | `string` | ✓ | ISO timestamp |

#### Interface `GoalContribution`
| Field | Type | Deskripsi |
|---|---|---|
| `id` | `string` | ID unik |
| `userId` | `string` | Referensi ke `User.id` |
| `userName` | `string` | Nama pengguna |
| `amount` | `number` | Nominal setoran (IDR) |
| `note?` | `string` | Catatan setoran |
| `date` | `string` | `YYYY-MM-DD` |

#### Interface `DashboardSummary`
| Field | Type | Deskripsi |
|---|---|---|
| `totalBalance` | `number` | Jumlah semua saldo dompet |
| `monthlyIncome` | `number` | Pemasukan bulan ini |
| `monthlyExpense` | `number` | Pengeluaran bulan ini |
| `monthlySavings` | `number` | Tabungan bersih bulan ini |
| `cashFlow` | `CashFlowPoint[]` | Data 6 bulan untuk chart |
| `categoryBreakdown` | `{categoryId, amount, percentage}[]` | Breakdown per kategori |

#### Interface `CashFlowPoint`
| Field | Type | Deskripsi |
|---|---|---|
| `label` | `string` | Label bulan (contoh: `'Apr'`) |
| `income` | `number` | Total pemasukan bulan tersebut |
| `expense` | `number` | Total pengeluaran bulan tersebut |

#### Form Payload Interfaces
| Interface | Digunakan Di | Field Utama |
|---|---|---|
| `CreateTransactionPayload` | `AddTransactionSheet` | type, amount, categoryId, walletId, description, date |
| `CreateBudgetPayload` | `CreateBudgetSheet` | name, categoryId, limit, period, startDate, endDate, isShared |
| `CreateGoalPayload` | `CreateGoalModal` | name, targetAmount, deadline, walletId, note, isShared |
| `TopUpGoalPayload` | `TopUpSheet` | goalId, amount, note, walletId |

---

### 3.3 Utility Functions

Semua fungsi di `src/lib/utils.ts` bersifat pure (tidak ada side effect).

#### `formatCurrency(amount, compact?)`
Memformat angka IDR.

| Parameter | Type | Default | Deskripsi |
|---|---|---|---|
| `amount` | `number` | — | Nilai dalam IDR |
| `compact` | `boolean` | `false` | Jika true, format singkat |

```ts
formatCurrency(1500000)         // → "Rp 1.500.000"
formatCurrency(1500000, true)   // → "Rp 1,5jt"
formatCurrency(350000, true)    // → "Rp 350rb"
```

#### `formatDate(dateStr, format?)`
Memformat string tanggal ke bahasa Indonesia.

| `format` | Output contoh |
|---|---|
| `'short'` (default) | `"22 Apr 2026"` |
| `'long'` | `"22 April 2026"` |
| `'relative'` | `"Hari ini"`, `"Kemarin"`, `"3 hari lalu"`, lalu fallback ke `short` |

#### `formatPercent(current, total)`
Menghitung persentase (0–100), aman dari pembagian nol.

```ts
formatPercent(750000, 1500000) // → 50
formatPercent(2000000, 1500000) // → 100 (capped)
formatPercent(0, 0) // → 0
```

#### `getProgressColor(percent)`
Mengembalikan Tailwind class untuk progress bar.

```ts
getProgressColor(60)  // → 'bg-primary-500'
getProgressColor(80)  // → 'bg-amber-500'
getProgressColor(95)  // → 'bg-red-500'
```

#### `getBudgetStatusColor(percent)`
Mengembalikan Tailwind class gabungan untuk badge status anggaran.

```ts
getBudgetStatusColor(60)  // → 'text-emerald-600 bg-emerald-50'
getBudgetStatusColor(85)  // → 'text-amber-600 bg-amber-50'
getBudgetStatusColor(100) // → 'text-red-600 bg-red-50'
```

#### `estimateMonthlySaving(target, current, deadline)`
Menghitung estimasi setoran bulanan yang diperlukan.

```ts
estimateMonthlySaving(10_000_000, 3_500_000, '2026-10-31')
// Sisa = 6.500.000 / ~6 bulan = Rp 1.083.334
```

#### `generateId()`
Membuat ID unik berbasis timestamp + random. Digunakan secara internal.

---

### 3.4 Mock API Layer

`src/lib/api.ts` mensimulasikan backend dengan in-memory state. Setiap fungsi mengembalikan Promise (ada delay simulasi 100–300ms).

#### Variabel In-Memory State
```ts
let _wallets: Wallet[]
let _transactions: Transaction[]
let _budgets: Budget[]
let _goals: SavingsGoal[]
```

#### Endpoint yang Tersedia

| Fungsi | HTTP Ekuivalen | Deskripsi |
|---|---|---|
| `api.getMe()` | `GET /users/me` | Profil pengguna aktif |
| `api.getWallets()` | `GET /wallets` | Semua dompet |
| `api.updateWalletBalance(id, delta)` | `PATCH /wallets/:id` | Update saldo ±delta |
| `api.getCategories()` | `GET /categories` | Semua kategori |
| `api.getTransactions()` | `GET /transactions` | Semua transaksi (sorted desc) |
| `api.createTransaction(payload)` | `POST /transactions` | Catat transaksi + update saldo |
| `api.getBudgets()` | `GET /budgets` | Semua anggaran |
| `api.createBudget(payload)` | `POST /budgets` | Buat anggaran baru |
| `api.getGoals()` | `GET /goals` | Semua target tabungan |
| `api.createGoal(payload)` | `POST /goals` | Buat target baru |
| `api.topUpGoal(goalId, amount, note?)` | `PATCH /goals/:id/topup` | Tambah setoran |
| `api.getDashboard()` | `GET /dashboard` | Data ringkasan dashboard |

#### Side Effects `createTransaction`
`api.createTransaction` secara otomatis memutasi `_wallets`:
- **expense:** `walletId.balance -= amount`
- **income:** `walletId.balance += amount`
- **transfer:** `walletId.balance -= amount`, `toWalletId.balance += amount`

---

### 3.5 Pinia Stores

Satu store per domain. Semua store menggunakan **Setup Store** syntax (bukan Options API).

#### `useTransactionStore` (`stores/transactions.ts`)

| State | Type | Deskripsi |
|---|---|---|
| `transactions` | `Ref<Transaction[]>` | Array transaksi |
| `loading` | `Ref<boolean>` | Status loading fetch |

| Computed | Type | Deskripsi |
|---|---|---|
| `sortedTransactions` | `Transaction[]` | Diurutkan by date DESC |
| `groupedByDate` | `Map<string, Transaction[]>` | Dikelompokkan by tanggal (`YYYY-MM-DD`) |

| Action | Parameter | Deskripsi |
|---|---|---|
| `fetchTransactions()` | — | Fetch dari API, set `transactions` |
| `addTransaction(payload)` | `CreateTransactionPayload` | Catat transaksi baru, `unshift` ke state |

#### `useWalletStore` (`stores/wallets.ts`)

| State/Computed | Type | Deskripsi |
|---|---|---|
| `wallets` | `Ref<Wallet[]>` | Semua dompet |
| `loading` | `Ref<boolean>` | Status loading |
| `totalBalance` | `computed number` | Jumlah seluruh saldo |
| `defaultWallet` | `computed Wallet` | Dompet `isDefault: true` atau pertama |

| Action | Deskripsi |
|---|---|
| `fetchWallets()` | Fetch dari API |

#### `useBudgetStore` (`stores/budgets.ts`)

| State/Computed | Type | Deskripsi |
|---|---|---|
| `budgets` | `Ref<Budget[]>` | Semua anggaran |
| `loading` | `Ref<boolean>` | Status loading |
| `personalBudgets` | `computed Budget[]` | Filter `isShared === false` |
| `sharedBudgets` | `computed Budget[]` | Filter `isShared === true` |
| `budgetsWithProgress` | `computed (Budget & {percent, remaining})[]` | Ditambahkan `percent` & `remaining` |

| Action | Parameter | Deskripsi |
|---|---|---|
| `fetchBudgets()` | — | Fetch dari API |
| `createBudget(payload)` | `CreateBudgetPayload` | Buat anggaran + push ke state |
| `getBudgetById(id)` | `string` | Lookup by ID |

#### `useSavingsStore` (`stores/savings.ts`)

| State/Computed | Type | Deskripsi |
|---|---|---|
| `goals` | `Ref<SavingsGoal[]>` | Semua target tabungan |
| `loading` | `Ref<boolean>` | Status loading |
| `activeGoals` | `computed SavingsGoal[]` | Filter `status === 'active'` |
| `completedGoals` | `computed SavingsGoal[]` | Filter `status === 'completed'` |
| `goalsWithProgress` | `computed (SavingsGoal & {percent, remaining})[]` | Ditambahkan kalkulasi |

| Action | Parameter | Deskripsi |
|---|---|---|
| `fetchGoals()` | — | Fetch dari API |
| `createGoal(payload)` | `CreateGoalPayload` | Buat target baru + push ke state |
| `topUp(payload)` | `TopUpGoalPayload` | Tambah setoran, update `currentAmount` & `contributions` |
| `getGoalById(id)` | `string` | Lookup by ID |

#### `useCategoryStore` (`stores/categories.ts`)

| State | Type | Deskripsi |
|---|---|---|
| `categories` | `Ref<Category[]>` | Semua kategori |

| Action | Deskripsi |
|---|---|
| `fetchCategories()` | Fetch dari API |
| `getCategoryById(id)` | Lookup by ID |

---

### 3.6 Vue Router

Route tree menggunakan **nested routes** di bawah `AppShell` sebagai root layout.

```
/                          → DashboardView         (name: 'dashboard')
/transactions              → TransactionsView       (name: 'transactions')
/budget                    → BudgetView             (name: 'budget')
/budget/:id                → BudgetDetailView       (name: 'budget-detail')
/savings                   → SavingsView            (name: 'savings')
/savings/:id               → SavingsDetailView      (name: 'savings-detail')
/reports                   → ReportsView            (name: 'reports')
```

- Semua route menggunakan **lazy loading** (`() => import(...)`)
- Mode History: `createWebHistory()` — tanpa `#` di URL
- `meta.title` tersedia untuk setiap route (belum di-bind ke `<title>` tag, siap untuk dikembangkan)

---

## 4. Layout & Navigasi

### 4.1 AppShell

**File:** `src/components/layout/AppShell.vue`

Komponen wrapper utama yang membungkus semua halaman. Bertanggung jawab atas:

```
┌─────────────────────────────────┐
│                                 │
│   <main>                        │
│   ScrollArea (pb-20)            │
│   └── <RouterView>              │
│       └── <Transition fade>     │
│           └── [View Component]  │
│                                 │
├─────────────────────────────────┤
│  Bottom Navigation Bar          │  ← fixed bottom
├─────────────────────────────────┤
│          [safe area]            │
└─────────────────────────────────┘

[FAB] ← fixed bottom-20 right-4, z-40
```

**Struktur DOM:**
```html
<div class="flex flex-col h-screen max-w-md mx-auto bg-white">
  <main class="flex-1 overflow-y-auto no-scrollbar pb-20">
    <!-- RouterView dengan fade transition -->
  </main>
  <nav class="fixed bottom-0 ...">
    <!-- 5 tab links -->
  </nav>
  <button class="fixed bottom-20 right-4 ...">
    <!-- FAB Plus icon -->
  </button>
  <Teleport to="body">
    <AddTransactionSheet v-model="showAddTransaction" />
  </Teleport>
</div>
```

**State:**
| Ref | Type | Deskripsi |
|---|---|---|
| `showAddTransaction` | `boolean` | Kontrol visibilitas bottom sheet transaksi |

**Logika `isActive(to)`:**
- Untuk path `/`: cek `route.path === '/'` (exact match)
- Untuk path lain: cek `route.path.startsWith(to)` (prefix match, cocok untuk nested routes)

---

### 4.2 Bottom Navigation Bar

```
┌────┬────────┬────────┬────────┬────┐
│ 🏠 │  ↔️    │  👛    │  🐷   │ 📊 │
│Ber-│Trans-  │Ang-    │Tabung- │Lap-│
│anda│aksi    │garan   │an      │oran│
└────┴────────┴────────┴────────┴────┘
```

Setiap tab adalah `<RouterLink>` dengan:
- **Default state:** `text-slate-400`
- **Hover state:** `hover:text-slate-600`
- **Active state:** `text-primary-600` + ikon `scale-110`
- **Active indicator:** garis horizontal tipis (`h-0.5 bg-primary-500`) di atas ikon

| Tab | Rute | Ikon (Lucide) |
|---|---|---|
| Beranda | `/` | `HomeIcon` |
| Transaksi | `/transactions` | `ArrowLeftRightIcon` |
| Anggaran | `/budget` | `WalletIcon` |
| Tabungan | `/savings` | `PiggyBankIcon` |
| Laporan | `/reports` | `BarChart3Icon` |

---

### 4.3 FAB (Floating Action Button)

- **Posisi:** `fixed bottom-20 right-4` — tepat di atas nav bar
- **Ukuran:** `w-14 h-14` (56×56px)
- **Warna:** `bg-primary-600` dengan shadow biru `rgba(2,132,199,0.4)`
- **Ikon:** `PlusIcon` (Lucide) `w-7 h-7`
- **Interaksi:** `active:scale-95` (spring back on tap)
- **Aksi:** membuka `AddTransactionSheet` via `showAddTransaction = true`
- **z-index:** `z-40` (di bawah `z-50` nav bar dan sheet/modal)

---

## 5. Halaman (Views)

### 5.1 Dashboard (Beranda)

**File:** `src/views/DashboardView.vue`
**Route:** `/`

Halaman utama yang memberikan ringkasan seluruh kondisi keuangan dalam satu scroll.

#### Struktur Layout (dari atas ke bawah)

```
┌─────────────────────────────────────────────────────┐
│  HEADER GRADIENT (from-primary-700 to-primary-500)  │
│  ┌───────────────────────┐  ┌───┐                   │
│  │ "Selamat Pagi,"       │  │ A │ ← avatar inisial   │
│  │ Andi Pratama 👋       │  └───┘                   │
│  └───────────────────────┘                          │
│  ┌─────────────────────────────────────────────────┐│
│  │  Total Saldo                     bg-white/15    ││
│  │  Rp 13.975.000                                  ││
│  │  ● Pemasukan Rp10jt  ● Pengeluaran Rp1,9jt     ││
│  └─────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────┤
│  WALLET SCROLL (horizontal, no-scrollbar)           │
│  ┌──────────────┐ ┌──────────────┐ ┌─────────────┐ │
│  │ 💵 Tunai     │ │ 🏦 BCA      │ │ 📱 GoPay   │ │
│  │ Rp 350rb     │ │ Rp 12,5jt   │ │ Rp 875rb   │ │
│  └──────────────┘ └──────────────┘ └─────────────┘ │
├─────────────────────────────────────────────────────┤
│  CASH FLOW CHART (bg-white card)                    │
│  Arus Kas                              [6 Bulan]    │
│  [Bar chart 6 bulan income vs expense]              │
├─────────────────────────────────────────────────────┤
│  ANGGARAN AKTIF                    [Lihat semua →]  │
│  [BudgetCard compact] × 3                           │
├─────────────────────────────────────────────────────┤
│  TARGET TABUNGAN                   [Lihat semua →]  │
│  [GoalCard compact] × 2                             │
├─────────────────────────────────────────────────────┤
│  TRANSAKSI TERBARU                 [Lihat semua →]  │
│  [TransactionItem] × 5                              │
└─────────────────────────────────────────────────────┘
```

#### Elemen Detail

**Header Gradient:**
- Background: `bg-gradient-to-br from-primary-700 to-primary-500`
- Decorative circles: 2 buah `rounded-full bg-white opacity-10` (dekoratif)
- Greeting: `text-primary-200 text-sm` + `text-xl font-bold`
- Avatar: `w-10 h-10 rounded-full bg-white/20` menampilkan inisial nama pertama

**Total Balance Card (`bg-white/15 backdrop-blur-sm rounded-ios-xl`):**
- Label: `text-primary-100 text-xs`
- Angka: `text-3xl font-bold tracking-tight`
- Indikator baris bawah: dot warna (`emerald-300` dan `red-300`) + label + nilai

**Wallet Card (per item):**
- Container: `flex-shrink-0 bg-white rounded-ios-lg px-4 py-3 shadow-ios-card min-w-[160px]`
- Ikon: `w-9 h-9 rounded-full` dengan background warna `wallet.color + '20'` (hex dengan opacity 12%)
- Teks nama: `text-xs text-slate-500 font-medium`
- Saldo: `text-sm font-bold text-slate-800`

**Section "Lihat semua":**
- `RouterLink` dengan class `text-xs text-primary-600 font-medium`
- Heading section: `font-semibold text-slate-800`

**Data Fetching (onMounted):**
Paralel via `Promise.all`: `fetchWallets`, `fetchTransactions`, `fetchBudgets`, `fetchGoals`, `fetchCategories`, `api.getDashboard()`, `api.getMe()`

---

### 5.2 Transaksi

**File:** `src/views/transactions/TransactionsView.vue`
**Route:** `/transactions`

#### Struktur Layout

```
┌─────────────────────────────────────────────────────┐
│  HEADER (bg-white, border-b)                        │
│  Transaksi                                          │
│  [Semua] [💸 Pengeluaran] [💰 Pemasukan] [🔄 Transfer] │
│  (scrollable horizontal chip filters)               │
├─────────────────────────────────────────────────────┤
│  SEARCH BAR                                         │
│  🔍 [input "Cari transaksi..."] [✕ clear]          │
├─────────────────────────────────────────────────────┤
│  GROUPED TRANSACTIONS                               │
│  22 April 2026 (header)              +Rp xx (net)  │
│  ┌─────────────────────────────────────────────┐   │
│  │ [TransactionItem]                           │   │
│  │ [TransactionItem]                           │   │
│  └─────────────────────────────────────────────┘   │
│  21 April 2026                                      │
│  ┌─────────────────────────────────────────────┐   │
│  │ [TransactionItem]                           │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

#### Filter Chips

| Value | Label | Aksi |
|---|---|---|
| `'all'` | `Semua` | Tampilkan semua |
| `'expense'` | `💸 Pengeluaran` | Filter `type === 'expense'` |
| `'income'` | `💰 Pemasukan` | Filter `type === 'income'` |
| `'transfer'` | `🔄 Transfer` | Filter `type === 'transfer'` |

**Active chip style:** `bg-primary-600 text-white`
**Inactive chip style:** `bg-slate-100 text-slate-600`

#### Search Bar
- `bg-white rounded-ios shadow-ios-card`
- Ikon `SearchIcon` (Lucide) di kiri
- Input `text-sm` dengan `v-model="searchQuery"`
- Tombol clear `XIcon` muncul hanya jika `searchQuery !== ''`
- Filter dilakukan pada: `transaction.description` dan nama `category` (case-insensitive)

#### Date Group Header
- Tanggal: `text-xs font-semibold text-slate-500 uppercase tracking-wide` → format `'long'`
- Net daily balance: `text-xs text-slate-400` — income (+), expense (-), transfer (netral)

#### Empty State
```
🔍
Tidak ada transaksi
Coba ubah filter atau kata kunci pencarian
```

#### Computed: `filteredGroups`
Pipeline: semua transaksi → filter by type → filter by query → group by date → `Map<string, Transaction[]>` → `[...entries()]`

---

### 5.3 Anggaran (Budget)

**File:** `src/views/budget/BudgetView.vue`
**Route:** `/budget`

#### Struktur Layout

```
┌─────────────────────────────────────────────────────┐
│  HEADER                          [+ Buat Anggaran]  │
│  Anggaran                                           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐            │
│  │ Total    │ │ Total    │ │ Sisa     │            │
│  │ Limit    │ │ Terpakai │ │          │            │
│  └──────────┘ └──────────┘ └──────────┘            │
├─────────────────────────────────────────────────────┤
│  TAB TOGGLE                                         │
│  ┌──────────────┐ ┌──────────────┐                 │
│  │   Personal   │ │ 👥 Bersama  │                 │
│  └──────────────┘ └──────────────┘                 │
├─────────────────────────────────────────────────────┤
│  [BudgetCard] × N                                   │
└─────────────────────────────────────────────────────┘
```

#### Summary Stats (3 kolom)
- Background: `bg-slate-50 rounded-ios p-3 text-center`
- Total Limit: `text-sm font-bold text-slate-800`
- Total Terpakai: `text-sm font-bold text-red-600`
- Sisa: `text-sm font-bold text-emerald-600`

#### Tab Toggle
- Container: `bg-slate-100 rounded-xl p-1`
- Active: `bg-white text-slate-900 shadow-sm rounded-lg`
- Inactive: `text-slate-500`
- Type-safe: menggunakan `'personal' | 'shared'` literal type

#### Tombol "+ Buat Anggaran"
- Style: `bg-primary-600 text-white px-3.5 py-2 rounded-xl`
- Ikon: `PlusIcon` (Lucide)
- Aksi: membuka `CreateBudgetSheet` via `showCreateSheet = true`

#### Empty State (per tab)
- Personal: 💼 "Belum ada anggaran"
- Shared: 👥 "Belum ada anggaran bersama"

---

### 5.4 Detail Anggaran

**File:** `src/views/budget/BudgetDetailView.vue`
**Route:** `/budget/:id`

#### Struktur Layout

```
┌─────────────────────────────────────────────────────┐
│  HEADER (bg-white)                                  │
│  ← [Nama Anggaran]              [badge Bersama?]    │
│  ┌─────────────────────────────────────────────┐   │
│  │  Terpakai       Limit        (dark gradient) │   │
│  │  Rp x.xxx.xxx  Rp x.xxx.xxx                 │   │
│  │  ████████████░░░░░░░░░░░ xx%                │   │
│  │  xx% terpakai         Sisa Rp xxx           │   │
│  └─────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────┤
│  KONTRIBUSI ANGGOTA (hanya jika isShared)           │
│  ┌─────────────────────────────────────────────┐   │
│  │ [A] Andi Pratama  [Owner]      Rp 5jt      │   │
│  │ [S] Sari Dewi     [Member]     Rp 2jt      │   │
│  └─────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────┤
│  TRANSAKSI TERKAIT                                  │
│  [TransactionItem] × N (max 10)                     │
└─────────────────────────────────────────────────────┘
```

#### Summary Card (dark)
- Background: `bg-gradient-to-br from-slate-800 to-slate-700`
- Progress bar track: `bg-white/20`
- Progress bar fill: warna dinamis dari `getProgressColor()`
- Sisa: `text-emerald-300` (positif) atau `text-red-300` (melebihi)

#### Member Item
- Avatar: `w-9 h-9 rounded-full bg-primary-100` dengan inisial huruf pertama nama
- Role badge:
  - `owner` → `bg-amber-100 text-amber-700`
  - `member` → `bg-slate-100 text-slate-600`
- Total spent: `text-sm font-semibold text-red-500`

#### Filter Transaksi Terkait
- Budget personal: filter by `categoryId === budget.categoryId`
- Shared budget: filter by `sharedBudgetId === budget.id`
- Ditampilkan max 10 item terbaru

---

### 5.5 Tabungan (Savings)

**File:** `src/views/savings/SavingsView.vue`
**Route:** `/savings`

#### Struktur Layout

```
┌─────────────────────────────────────────────────────┐
│  HEADER                          [+ Buat Target]    │
│  Tabungan                                           │
│  ┌────────┐ ┌────────┐ ┌──────────────────┐        │
│  │ Aktif  │ │Tercapai│ │ Total Tabungan   │        │
│  │   2   │ │   1   │ │  Rp 12,25jt      │        │
│  └────────┘ └────────┘ └──────────────────┘        │
├─────────────────────────────────────────────────────┤
│  AKTIF                                              │
│  [GoalCard] × N (active goals)                      │
├─────────────────────────────────────────────────────┤
│  TERCAPAI ✓                                         │
│  [GoalCard] × N (completed goals)                   │
└─────────────────────────────────────────────────────┘
```

#### Stats Cards (3 kolom)
- Aktif: `text-lg font-bold text-primary-600`
- Tercapai: `text-lg font-bold text-emerald-600`
- Total Tabungan: `text-sm font-bold text-slate-800` (ukuran lebih kecil, angka lebih panjang)

#### Section Label
- `text-xs font-semibold text-slate-500 uppercase tracking-wide`

#### Empty State
```
🐷
Belum ada target tabungan
Mulai menabung untuk tujuan Anda
[+ Buat Target] (link)
```

#### Tombol "+ Buat Target"
- Style identik dengan tombol di `BudgetView`
- Aksi: membuka `CreateGoalModal` via `showCreateModal = true`

---

### 5.6 Detail Tabungan

**File:** `src/views/savings/SavingsDetailView.vue`
**Route:** `/savings/:id`

#### Struktur Layout

```
┌─────────────────────────────────────────────────────┐
│  HEADER (bg-white)                                  │
│  ← [Nama Target]                                    │
│  ┌─────────────────────────────────────────────┐   │
│  │  Terkumpul     Target  (amber gradient card) │   │
│  │  Rp x.xxx.xxx  Rp x.xxx.xxx                 │   │
│  │  ████████████░░░░░░░░░░░ xx%                │   │
│  │  xx% tercapai    Sisa Rp xxx / 🎉 Tercapai! │   │
│  └─────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────┤
│  PENCAPAIAN (milestone tracker)                     │
│  [Mulai]──✓──[25%]──✓──[50%]──○──[75%]──○──[🏆]   │
├─────────────────────────────────────────────────────┤
│  DETAIL                                             │
│  Tenggat / Rekening Sumber / Catatan / Estimasi    │
├─────────────────────────────────────────────────────┤
│  [+ Tambah Dana]  ← hanya jika status === 'active' │
├─────────────────────────────────────────────────────┤
│  RIWAYAT SETORAN                                    │
│  [Avatar] Andi Pratama  "Bonus bulan Mei"  +Rp2jt  │
│  [Avatar] Andi Pratama  "Gaji Februari"    +Rp1jt  │
└─────────────────────────────────────────────────────┘
```

#### Header Card (amber gradient)
- Background: `bg-gradient-to-br from-amber-500 to-orange-500`
- Progress bar track: `bg-white/25`
- Progress bar fill: `bg-white` (active) atau `bg-emerald-300` (completed)

#### Milestone Tracker
5 titik: Mulai → 25% → 50% → 75% → 100% (🏆)

Setiap titik:
- **Tercapai:** `bg-emerald-500 text-white` (w-6 h-6 rounded-full)
- **Belum:** `bg-slate-200 text-slate-400`
- Konektor horizontal: `bg-emerald-400` (jika titik berikutnya tercapai) atau `bg-slate-200`

```ts
const milestones = [
  { percent: 0,   label: 'Mulai' },
  { percent: 25,  label: '25%'   },
  { percent: 50,  label: '50%'   },
  { percent: 75,  label: '75%'   },
  { percent: 100, label: '100%'  },
]
```

#### Estimation Callout
Ditampilkan jika `goal.status === 'active'` dan `monthlySaving > 0`:
```
💡 Perlu menabung ±Rp 1,08jt/bulan untuk mencapai target.
```
Style: `text-xs text-blue-600 bg-blue-50 rounded-ios px-3 py-2`

#### Tombol "+ Tambah Dana"
- Background: `bg-amber-500` dengan shadow amber
- Hanya tampil jika `goal.status === 'active'`
- Membuka `TopUpSheet`

#### Riwayat Setoran
- Avatar: inisial huruf pertama + `bg-amber-100 text-amber-700`
- Nama + catatan: `text-sm / text-xs text-slate-400`
- Nominal: `text-sm font-semibold text-emerald-600` dengan prefix `+`
- Diurutkan terbaru di atas (`[...contributions].reverse()`)

---

### 5.7 Laporan (Reports)

**File:** `src/views/reports/ReportsView.vue`
**Route:** `/reports`

#### Struktur Layout

```
┌─────────────────────────────────────────────────────┐
│  HEADER                                             │
│  Laporan                                            │
│  Ringkasan keuangan Anda                            │
├─────────────────────────────────────────────────────┤
│  PERIOD SELECTOR (tab toggle)                       │
│  [Minggu Ini] [Bulan Ini] [Tahun Ini]              │
├─────────────────────────────────────────────────────┤
│  STATS GRID (2×2)                                   │
│  ┌────────────────┐ ┌────────────────┐             │
│  │ 📈 Pemasukan   │ │ 📉 Pengeluaran │             │
│  │ Rp 10jt       │ │ Rp 1,9jt      │             │
│  │ +8% vs kemarin│ │ -12% vs kemarin│             │
│  └────────────────┘ └────────────────┘             │
│  ┌────────────────┐ ┌────────────────┐             │
│  │ 💎 Tabungan   │ │ % Rate         │             │
│  │ Bersih        │ │ Progress bar   │             │
│  └────────────────┘ └────────────────┘             │
├─────────────────────────────────────────────────────┤
│  CASH FLOW CHART (6 bulan)                          │
├─────────────────────────────────────────────────────┤
│  KATEGORI BREAKDOWN                                 │
│  [ikon] Makan & Minum      Rp 985rb  ███░░ 51%    │
│  [ikon] Transportasi       Rp 420rb  ██░░░ 22%    │
│  ...                                               │
├─────────────────────────────────────────────────────┤
│  EKSPOR                                             │
│  [📄 Ekspor Laporan PDF]                            │
│  [📊 Ekspor Data CSV / Excel]                       │
└─────────────────────────────────────────────────────┘
```

#### Period Toggle
Identik dengan tab toggle di `BudgetView`. State: `activePeriod: 'weekly' | 'monthly' | 'yearly'`

> ⚠️ Saat ini hanya UI; logika filter data by period belum diimplementasi.

#### Summary Cards (2×2 grid)
- Pemasukan: `text-lg font-bold text-emerald-600` + `TrendingUpIcon`
- Pengeluaran: `text-lg font-bold text-red-500` + `TrendingDownIcon`
- Tabungan Bersih: `text-lg font-bold text-primary-600`
- Tingkat Tabungan: persentase + progress bar horizontal `bg-primary-500`

**Formula savings rate:**
```ts
savingsRate = Math.round((monthlySavings / monthlyIncome) * 100)
```

#### Category Breakdown Item
```
[ikon emoji] | Nama Kategori | [Rp xxx] | [progress bar] | [xx%]
```
- Ikon dalam `w-8 h-8 rounded-full` dengan background `color + '20'`
- Progress bar fill menggunakan `backgroundColor: category.color` (inline style — satu-satunya pengecualian yang diizinkan karena warnanya dinamis per kategori)

#### Tombol Ekspor
- PDF: `bg-red-50 text-red-600 border-red-200` + `FileTextIcon`
- CSV: `bg-emerald-50 text-emerald-600 border-emerald-200` + `TableIcon`

> ⚠️ Fungsionalitas ekspor belum diimplementasi (tampilan saja).

---

## 6. Komponen

### 6.1 TransactionItem

**File:** `src/components/transactions/TransactionItem.vue`
**Digunakan di:** `DashboardView`, `TransactionsView`, `BudgetDetailView`

#### Props
| Prop | Type | Wajib | Deskripsi |
|---|---|---|---|
| `transaction` | `Transaction` | ✓ | Objek transaksi |

#### Anatomy
```
┌─────────────────────────────────────────────────────┐
│ [ikon] │ [deskripsi]            │       [+ Rp xxxx] │
│  bg20% │  [kategori · wallet]   │         hari ini  │
└─────────────────────────────────────────────────────┘
```

| Elemen | Detail |
|---|---|
| **Ikon kategori** | `w-10 h-10 rounded-full`, background: `category.color + '20'` (opacity 12%) |
| **Deskripsi** | `text-sm font-medium text-slate-800 truncate` |
| **Metadata** | `text-xs text-slate-400` — nama kategori · nama wallet, keduanya `truncate` |
| **Nominal** | `text-sm font-semibold`, warna dinamis |
| **Tanggal** | `text-[10px] text-slate-400`, format `'relative'` |

**Warna & Prefix Nominal:**
| Type | Warna | Prefix |
|---|---|---|
| `income` | `text-emerald-600` | `+` |
| `expense` | `text-red-500` | `-` |
| `transfer` | `text-indigo-600` | `→` |

**Interaksi:** `active:bg-slate-50` (highlight saat di-tap)

---

### 6.2 BudgetCard

**File:** `src/components/budget/BudgetCard.vue`
**Digunakan di:** `DashboardView` (compact), `BudgetView`

#### Props
| Prop | Type | Wajib | Deskripsi |
|---|---|---|---|
| `budget` | `Budget & { percent?: number; remaining?: number }` | ✓ | Data anggaran (bisa dari `budgetsWithProgress`) |
| `compact` | `boolean` | — | Sembunyikan baris "Sisa anggaran" |

Seluruh kartu adalah `<RouterLink to="/budget/:id">`.

#### Anatomy
```
┌────────────────────────────────────────────────────┐
│ [cat ikon] [Nama]          [badge Bersama?] [xx%] │
│            Rp xxx / Rp xxx                        │
│ ████████████████████░░░░░░░░░░░░░ (progress bar) │
│ Sisa anggaran          Rp xxx (hanya jika !compact)│
└────────────────────────────────────────────────────┘
```

| Elemen | Detail |
|---|---|
| **Ikon kategori** | `w-9 h-9 rounded-full`, bg: `budget.color + '20'` |
| **Nama** | `text-sm font-semibold text-slate-800` |
| **Badge Bersama** | `text-[10px] bg-violet-100 text-violet-700 rounded-full` |
| **Persentase badge** | warna dinamis dari `getBudgetStatusColor()` |
| **Spent / Limit** | `text-xs text-slate-500` |
| **Progress Bar** | `h-2 rounded-full`, warna dari `getProgressColor()`, animasi `duration-700` |
| **Sisa** | Positif: `text-slate-700`, Negatif: `text-red-600 "(melebihi)"` |

---

### 6.3 GoalCard

**File:** `src/components/savings/GoalCard.vue`
**Digunakan di:** `DashboardView` (compact), `SavingsView`

#### Props
| Prop | Type | Wajib | Deskripsi |
|---|---|---|---|
| `goal` | `SavingsGoal` | ✓ | Data target tabungan |
| `compact` | `boolean` | — | Sembunyikan baris deadline & sisa |

Seluruh kartu adalah `<RouterLink to="/savings/:id">`.

#### Anatomy
```
┌────────────────────────────────────────────────────┐
│ [Nama]  [badge Bersama?] [badge Tercapai?]   [xx%]│
│ Rp xxx dari Rp xxx                                 │
│ ████████████████░░░░░░░░░░ (amber/emerald bar)    │
│ Tenggat: 31 Okt 2026         Sisa: Rp 6,5jt       │
│ (hanya jika !compact)                              │
└────────────────────────────────────────────────────┘
```

| Elemen | Detail |
|---|---|
| **Badge Bersama** | `bg-teal-100 text-teal-700` |
| **Badge Tercapai** | `bg-emerald-100 text-emerald-700` + `✓` |
| **Persentase** | `text-sm font-bold`, emerald (100%) atau primary (< 100%) |
| **Progress Bar** | `h-2`, `bg-saving` (amber) atau `bg-emerald-500` jika 100% |

---

### 6.4 CashFlowChart

**File:** `src/components/charts/CashFlowChart.vue`
**Digunakan di:** `DashboardView`, `ReportsView`

#### Props
| Prop | Type | Wajib | Deskripsi |
|---|---|---|---|
| `data` | `CashFlowPoint[]` | ✓ | Array data per bulan |

#### Konstanta
| Konstanta | Value | Deskripsi |
|---|---|---|
| `chartHeight` | `140px` | Tinggi total container |
| `barAreaHeight` | `100px` | Tinggi area bar (di atas label) |

#### Algoritma Bar Height
```ts
maxValue = Math.max(...data.flatMap(p => [p.income, p.expense]), 1)
barHeight = Math.max(Math.round((value / maxValue) * barAreaHeight), 2)
// minimum 2px agar bar tetap terlihat
```

#### Anatomy per kolom
```
[income bar - emerald-400]
[expense bar - red-400]
[label bulan - slate-400]
```

Setiap kolom menggunakan `flex-1` sehingga lebar otomatis proporsional.

**Legend di bawah chart:**
- Hijau (`emerald-400`): Pemasukan
- Merah (`red-400`): Pengeluaran

---

### 6.5 AddTransactionSheet

**File:** `src/components/transactions/AddTransactionSheet.vue`
**Dipanggil dari:** `AppShell` (via FAB)

#### Props & Emits
```ts
props: { modelValue: boolean }
emit: { 'update:modelValue': boolean }
```

#### Form Fields
| Field | Tipe Input | Validasi | Wajib |
|---|---|---|---|
| **Nominal** | `number` + prefix `Rp` | `> 0` | ✓ |
| **Kategori** | `<select>` — difilter by type | Tidak kosong (kecuali transfer) | ✓ |
| **Rekening** | `<select>` — menampilkan saldo | — | ✓ |
| **Rekening Tujuan** | `<select>` — hanya transfer | — | Jika transfer |
| **Keterangan** | `<input type="text">` | Tidak kosong | ✓ |
| **Tanggal** | `<input type="date">` | — | ✓ (default: hari ini) |

#### Type Tabs (3 tombol)
| Value | Label | Active Class |
|---|---|---|
| `expense` | `💸 Pengeluaran` | `bg-red-100 text-red-700` |
| `income` | `💰 Pemasukan` | `bg-emerald-100 text-emerald-700` |
| `transfer` | `🔄 Transfer` | `bg-indigo-100 text-indigo-700` |

#### Sheet Handle
`w-10 h-1 bg-slate-300 rounded-full` — ditampilkan di atas header.

#### Validasi
Error ditampilkan sebagai `<p class="text-xs text-red-500 mt-1">` langsung di bawah field terkait.

```ts
errors.amount    = 'Nominal harus lebih dari 0'
errors.categoryId = 'Pilih kategori terlebih dahulu'
errors.description = 'Keterangan tidak boleh kosong'
```

#### Reset on Open
`watch(modelValue)` — saat sheet dibuka (`val === true`), semua field direset ke nilai default.

#### Side Effect setelah Save
`walletStore.fetchWallets()` dipanggil ulang agar saldo tampil terkini.

#### Sheet Anatomy
```
[Handle bar]
[Header: "Catat Transaksi"           ✕]
[Type tabs: Pengeluaran | Pemasukan | Transfer]
[Form fields: Nominal, Kategori, Rekening, Keterangan, Tanggal]
[Simpan Transaksi button]
```

---

### 6.6 CreateBudgetSheet

**File:** `src/components/budget/CreateBudgetSheet.vue`
**Dipanggil dari:** `BudgetView`

#### Props & Emits
Identik dengan `AddTransactionSheet`.

#### Form Fields
| Field | Tipe Input | Validasi | Default |
|---|---|---|---|
| **Nama Anggaran** | `text` | Tidak kosong | — |
| **Kategori** | `<select>` — hanya expense/both | Tidak kosong | — |
| **Limit** | `number` + prefix `Rp` | `> 0` | — |
| **Periode** | Toggle button: Bulanan / Mingguan | — | `monthly` |
| **Tanggal Mulai** | `date` | — | Hari pertama bulan ini |
| **Tanggal Selesai** | `date` | — | Hari terakhir bulan ini |
| **Anggaran Bersama** | Toggle switch | — | `false` |

#### Toggle Switch (Anggaran Bersama)
```html
<button class="w-12 h-6 rounded-full bg-primary-600 / bg-slate-300">
  <div class="w-5 h-5 bg-white rounded-full shadow translate-x-6 / translate-x-0.5" />
</button>
```
Animasi: `transition-colors duration-200` pada track, `transition-transform duration-200` pada knob.

---

### 6.7 CreateGoalModal

**File:** `src/components/savings/CreateGoalModal.vue`
**Dipanggil dari:** `SavingsView`

Menggunakan **full-screen modal** (bukan bottom sheet) karena alur yang membutuhkan fokus penuh.

#### Props & Emits
Identik dengan sheet lainnya.

#### Form Fields
| Field | Tipe | Validasi | Deskripsi |
|---|---|---|---|
| **Nama Target** | `text` | Tidak kosong | Contoh: "Laptop Baru" |
| **Nominal Target** | `number` | `> 0` | Nominal dalam IDR |
| **Target Tanggal** | `date` | Tidak kosong, `min: today` | Tenggat pencapaian |
| **Rekening Sumber** | `<select>` | — | Default: wallet utama |
| **Catatan Motivasi** | `text` | — | Opsional |
| **Tabungan Bersama** | Toggle switch | — | Default: `false` |

#### Estimation Callout (Reactive)
Muncul secara otomatis saat `targetAmount > 0` dan `deadline` terisi:
```
💡 Untuk mencapai target ini, Anda perlu menabung
   Rp 1.666.667 per bulan.
```
Style: `bg-blue-50 border border-blue-200 rounded-ios p-3 text-xs text-blue-700`

#### Modal Structure
```
┌─────────────────────────────────────────────────────┐
│ [Header: "Buat Target Tabungan"              ✕]    │
│─────────────────────────────────────────────────────│
│ [Scrollable form area]                              │
│─────────────────────────────────────────────────────│
│ [Footer: "Buat Target Tabungan" button]             │
└─────────────────────────────────────────────────────┘
```
- Container: `fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-md mx-auto`
- Max height: `max-h-[90vh] flex flex-col` — header & footer `flex-shrink-0`, body `flex-1 overflow-y-auto`

---

### 6.8 TopUpSheet

**File:** `src/components/savings/TopUpSheet.vue`
**Dipanggil dari:** `SavingsDetailView`

#### Props
| Prop | Type | Wajib | Deskripsi |
|---|---|---|---|
| `modelValue` | `boolean` | ✓ | Kontrol visibilitas |
| `goal` | `SavingsGoal` | ✓ | Target yang akan di-top-up |

#### Form Fields
| Field | Tipe | Validasi |
|---|---|---|
| **Nominal Setoran** | `number` (autofocus) | `> 0` |
| **Catatan** | `text` | Opsional |

#### Flow: 2 Tahap

**Tahap 1 — Input:**
- Tampilkan info goal (nama + persentase saat ini) dalam `bg-amber-50 rounded-ios`
- Tampilkan saldo rekening sumber
- Tombol "Simpan Setoran"

**Tahap 2 — Konfirmasi (`showConfirm === true`):**
```
Konfirmasi Setoran
Nominal          +Rp xxx.xxx
Saldo setelah    Rp xxx.xxx

[Batal]  [Konfirmasi]
```
- Menggantikan tombol "Simpan Setoran" di bawahnya
- Klik "Batal" → kembali ke tahap 1 (`showConfirm = false`)
- Klik "Konfirmasi" → eksekusi `savingsStore.topUp()` + `walletStore.fetchWallets()`

---

## 7. Pola UI Reusable

### 7.1 Bottom Sheet

Digunakan di: `AddTransactionSheet`, `CreateBudgetSheet`, `TopUpSheet`

**Struktur wajib:**
```html
<Teleport to="body">
  <!-- Backdrop -->
  <Transition name="backdrop">
    <div v-if="modelValue" class="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
         @click="emit('update:modelValue', false)" />
  </Transition>

  <!-- Sheet -->
  <Transition name="sheet">
    <div v-if="modelValue"
         class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white rounded-t-2xl z-50 shadow-ios-sheet">
      <!-- Handle -->
      <div class="flex justify-center pt-3 pb-2">
        <div class="w-10 h-1 bg-slate-300 rounded-full" />
      </div>
      <!-- Header -->
      <div class="flex items-center justify-between px-5 pb-4 border-b border-slate-100">
        <h2 class="text-lg font-semibold text-slate-900">Judul Sheet</h2>
        <button @click="emit(...)"><XIcon /></button>
      </div>
      <!-- Content -->
      <div class="px-5 pt-4 pb-8">...</div>
    </div>
  </Transition>
</Teleport>
```

**Wajib:**
- `Teleport to="body"` untuk menghindari masalah z-index
- Klik backdrop menutup sheet
- Handle bar `w-10 h-1 bg-slate-300 rounded-full`
- `XIcon` sebagai tombol close

---

### 7.2 Modal Dialog

Digunakan di: `CreateGoalModal`

```html
<Teleport to="body">
  <Transition name="backdrop">
    <div v-if="modelValue" class="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm" ... />
  </Transition>
  <Transition name="modal">
    <div v-if="modelValue"
         class="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-md mx-auto bg-white rounded-2xl z-50 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
      <div class="px-5 py-4 border-b border-slate-100 flex-shrink-0">Header</div>
      <div class="px-5 py-4 overflow-y-auto flex-1">Content</div>
      <div class="px-5 pb-6 pt-3 border-t border-slate-100 flex-shrink-0">Footer</div>
    </div>
  </Transition>
</Teleport>
```

**Perbedaan vs Bottom Sheet:**
- Posisi: `top-1/2 -translate-y-1/2` (vertikal center)
- Transisi: scale (bukan slide)
- Backdrop: lebih gelap `bg-black/50` vs `bg-black/40`
- Rounded: `rounded-2xl` semua sisi (vs `rounded-t-2xl`)

---

### 7.3 Progress Bar

**Pola umum:**
```html
<div class="h-2 bg-slate-100 rounded-full overflow-hidden">
  <div
    class="h-full rounded-full transition-all duration-700 [class dari getProgressColor]"
    :style="{ width: `${percent}%` }"
  />
</div>
```

**Varian:**
| Varian | Height | Track | Fill | Digunakan di |
|---|---|---|---|---|
| Default | `h-2` | `bg-slate-100` | Dinamis (utility fn) | BudgetCard, GoalCard |
| Dark card | `h-2.5` | `bg-white/20` | Dinamis (utility fn) | BudgetDetailView |
| Amber | `h-3` | `bg-white/25` | `bg-white` / `bg-emerald-300` | SavingsDetailView |
| Stats | `h-1.5` | `bg-slate-100` | `bg-primary-500` (fixed) | ReportsView savings rate |
| Category | `h-1.5` | `bg-slate-100` | `backgroundColor: category.color` | ReportsView category |

---

### 7.4 Form & Validasi Inline

**Pola input teks:**
```html
<div>
  <label class="text-xs font-medium text-slate-500 mb-1 block">Label Field</label>
  <input
    v-model="form.field"
    class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm
           text-slate-900 outline-none
           focus:border-primary-400 focus:ring-2 focus:ring-primary-100
           transition-all placeholder:text-slate-300"
  />
  <p v-if="errors.field" class="text-xs text-red-500 mt-1">{{ errors.field }}</p>
</div>
```

**Pola input dengan prefix currency:**
```html
<div class="flex items-center bg-slate-50 border border-slate-200 rounded-ios px-4 py-3
            focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
  <span class="text-slate-500 text-sm mr-2 font-medium">Rp</span>
  <input type="number" inputmode="numeric" class="flex-1 bg-transparent outline-none ..." />
</div>
```

**Pola `errors` ref:**
```ts
const errors = ref<Record<string, string>>({})

function validate(): boolean {
  errors.value = {}
  if (!form.value.field) errors.value.field = 'Pesan error'
  return Object.keys(errors.value).length === 0
}
```

---

### 7.5 Toggle Switch

```html
<button
  @click="form.isShared = !form.isShared"
  class="w-12 h-6 rounded-full transition-colors duration-200 relative"
  :class="form.isShared ? 'bg-primary-600' : 'bg-slate-300'"
>
  <div
    class="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200"
    :class="form.isShared ? 'translate-x-6' : 'translate-x-0.5'"
  />
</button>
```

**Ukuran:** Track `w-12 h-6` (48×24px), Knob `w-5 h-5` (20×20px)

**State visual:**
- OFF: `bg-slate-300`, knob `translate-x-0.5`
- ON: `bg-primary-600`, knob `translate-x-6`

---

### 7.6 Badge / Lozenge

Digunakan untuk label status, tipe, atau peran.

| Badge | Class | Penggunaan |
|---|---|---|
| Bersama (budget) | `bg-violet-100 text-violet-700` | BudgetCard |
| Bersama (savings) | `bg-teal-100 text-teal-700` | GoalCard |
| Tercapai | `bg-emerald-100 text-emerald-700` | GoalCard |
| Owner | `bg-amber-100 text-amber-700` | BudgetDetailView member |
| Member | `bg-slate-100 text-slate-600` | BudgetDetailView member |

**Ukuran umum:** `text-[10px] px-1.5 py-0.5 rounded-full font-medium`

---

### 7.7 Empty State

**Pola konsisten:**
```html
<div class="text-center py-16 text-slate-400">
  <p class="text-4xl mb-3">[emoji]</p>
  <p class="font-medium">Pesan utama</p>
  <p class="text-sm mt-1">Pesan sekunder / instruksi</p>
  <button class="mt-4 text-primary-600 font-medium text-sm">CTA</button>
</div>
```

| Halaman/Tab | Emoji | Pesan Utama |
|---|---|---|
| Transaksi (search kosong) | 🔍 | "Tidak ada transaksi" |
| Budget Personal (kosong) | 💼 | "Belum ada anggaran" |
| Budget Shared (kosong) | 👥 | "Belum ada anggaran bersama" |
| Savings (kosong) | 🐷 | "Belum ada target tabungan" |

---

## 8. Data Mock & Seed

### Kategori (`src/mocks/categories.ts`)

Total **18 kategori** dibagi:
- **9 kategori expense:** Makan & Minum, Transportasi, Tagihan, Belanja, Kesehatan, Hiburan, Pendidikan, Rumah Tangga, Lainnya
- **6 kategori income:** Gaji, Freelance, Bisnis, Investasi, Hadiah/Bonus, Pemasukan Lain
- **3 kategori both** (shared budget): Venue, Catering, Dokumentasi

### Wallets (`src/mocks/data.ts`)
| ID | Nama | Tipe | Saldo |
|---|---|---|---|
| `wallet-cash` | Tunai | cash | Rp 350.000 |
| `wallet-bca` | BCA Tabungan | bank | Rp 12.500.000 (isDefault) |
| `wallet-gopay` | GoPay | ewallet | Rp 875.000 |
| `wallet-ovo` | OVO | ewallet | Rp 250.000 |

### Transactions
12 transaksi pre-loaded mencakup: expense harian, income gaji, freelance, transfer top-up, dan 2 shared budget transactions (persiapan pernikahan).

### Budgets
| ID | Nama | Limit | Spent | Jenis |
|---|---|---|---|---|
| `budget-food` | Makan & Minum | Rp 1.500.000 | Rp 985.000 | Personal |
| `budget-transport` | Transportasi | Rp 600.000 | Rp 420.000 | Personal |
| `budget-entertainment` | Hiburan | Rp 300.000 | Rp 89.000 | Personal |
| `budget-wedding` | Persiapan Pernikahan | Rp 50.000.000 | Rp 7.000.000 | **Shared** (2 members) |

### Savings Goals
| ID | Nama | Target | Terkumpul | Status |
|---|---|---|---|---|
| `goal-laptop` | Laptop Baru | Rp 10.000.000 | Rp 3.500.000 | active |
| `goal-vacation` | Liburan Bali | Rp 5.000.000 | Rp 5.000.000 | **completed** |
| `goal-emergency` | Dana Darurat | Rp 30.000.000 | Rp 8.750.000 | active |

---

## 9. Aksesibilitas & Mobile UX

### CSS Global (`src/style.css`)
```css
/* Hilangkan blue highlight bawaan iOS saat tap */
* { -webkit-tap-highlight-color: transparent; }

/* Smooth font rendering */
body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  /* Cegah bounce scroll di luar konten */
  overscroll-behavior: none;
}

/* Sembunyikan number input spinners */
input[type='number']::-webkit-inner-spin-button,
input[type='number']::-webkit-outer-spin-button {
  -webkit-appearance: none;
}
```

### Utility Classes
```css
/* Padding bawah aman untuk perangkat dengan home indicator */
.safe-bottom {
  padding-bottom: max(env(safe-area-inset-bottom), 0.5rem);
}

/* Sembunyikan scrollbar (untuk horizontal scroll wallet) */
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
```

### Touch Interactions
| Pola | Implementasi |
|---|---|
| Tap feedback tombol | `active:scale-95` atau `active:scale-[0.98]` |
| Tap feedback list item | `active:bg-slate-50 transition-colors` |
| Input focus visual | `focus:border-primary-400 focus:ring-2 focus:ring-primary-100` |
| Container focus (group) | `focus-within:border-primary-400 focus-within:ring-2` |

### Keyboard & Input
- Gunakan `inputmode="numeric"` pada semua input nominal untuk memunculkan keyboard angka di mobile
- `type="number"` dikombinasikan dengan `inputmode="numeric"` — spinner disembunyikan via CSS
- Input tanggal menggunakan `type="date"` native (memunculkan date picker sistem)
- Input pertama di `TopUpSheet` memiliki atribut `autofocus`

### Viewport & Safe Areas
- Semua halaman dibatasi `max-w-md` dan `mx-auto` — konten tidak meregang di tablet/desktop
- Bottom nav + FAB menggunakan `.safe-bottom` untuk iPhone dengan home indicator
- Main scroll area menggunakan `pb-20` untuk memberikan ruang di atas nav bar

---

*Dokumentasi ini mencerminkan kondisi kodebase pada tanggal **22 April 2026** — versi MVP Nabung.*
