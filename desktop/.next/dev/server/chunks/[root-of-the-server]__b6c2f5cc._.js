module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[project]/backend/supabase/server.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createServerClient",
    ()=>createServerClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
;
function createServerClient() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(("TURBOPACK compile-time value", "https://placeholder.supabase.co"), process.env.SUPABASE_SERVICE_ROLE_KEY);
}
}),
"[project]/desktop/src/lib/auth.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "auth",
    ()=>auth,
    "getUser",
    ()=>getUser,
    "handlers",
    ()=>handlers,
    "signIn",
    ()=>signIn,
    "signOut",
    ()=>signOut
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-auth/index.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$providers$2f$microsoft$2d$entra$2d$id$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-auth/providers/microsoft-entra-id.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$auth$2f$core$2f$providers$2f$microsoft$2d$entra$2d$id$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@auth/core/providers/microsoft-entra-id.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/backend/supabase/server.ts [app-route] (ecmascript)");
;
;
;
const { handlers, signIn, signOut, auth } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])({
    providers: [
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$auth$2f$core$2f$providers$2f$microsoft$2d$entra$2d$id$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])({
            clientId: process.env.MICROSOFT_CLIENT_ID,
            clientSecret: process.env.MICROSOFT_CLIENT_SECRET,
            issuer: `https://login.microsoftonline.com/${process.env.MICROSOFT_TENANT_ID}/v2.0`,
            authorization: {
                params: {
                    scope: "openid profile email User.Read"
                }
            }
        })
    ],
    pages: {
        signIn: "/login"
    },
    callbacks: {
        async signIn ({ user, profile }) {
            const email = user.email || profile?.email;
            if (!email || typeof email !== "string") return false;
            if (!email.endsWith("@utdallas.edu")) {
                return "/login?error=InvalidDomain";
            }
            const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createServerClient"])();
            const { data: existingUser } = await supabase.from("users").select("id, is_banned").eq("email", email).single();
            if (existingUser?.is_banned) {
                return "/banned";
            }
            if (!existingUser) {
                const displayName = user.name || profile?.name || email.split("@")[0];
                const avatarUrl = user.image || null;
                const { error } = await supabase.from("users").insert({
                    id: user.id,
                    email,
                    display_name: displayName,
                    avatar_url: avatarUrl
                });
                if (error) {
                    console.error("Failed to create user:", error);
                    return false;
                }
            }
            return true;
        },
        async jwt ({ token, user, profile }) {
            if (user) {
                token.email = user.email || profile?.email;
            }
            if (token.email) {
                const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createServerClient"])();
                const { data } = await supabase.from("users").select("id, is_admin, is_banned").eq("email", token.email).single();
                if (data) {
                    token.userId = data.id;
                    token.isAdmin = data.is_admin;
                    token.isBanned = data.is_banned;
                }
            }
            return token;
        },
        async session ({ session, token }) {
            if (session.user) {
                session.user.id = token.userId;
                session.isAdmin = token.isAdmin;
                session.isBanned = token.isBanned;
            }
            return session;
        }
    }
});
async function getUser() {
    const session = await auth();
    if (!session?.user?.id) return null;
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createServerClient"])();
    const { data } = await supabase.from("users").select("*").eq("id", session.user.id).single();
    return data;
}
}),
"[project]/backend/db/listings.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getListingById",
    ()=>getListingById,
    "getListingsFeed",
    ()=>getListingsFeed
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/backend/supabase/server.ts [app-route] (ecmascript)");
;
async function getListingsFeed({ category, q, sort = "newest", cursor, limit = 20 }) {
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createServerClient"])();
    let query = supabase.from("listings").select(`id, title, price, is_negotiable, is_trade, condition, category, course_number, created_at,
       seller:users!seller_id(id, display_name, avatar_url, avg_rating),
       listing_images!inner(thumbnail_url, display_order)`).eq("status", "active").limit(limit + 1);
    if (category) {
        query = query.eq("category", category);
    }
    if (q) {
        query = query.or(`title.ilike.%${q}%,description.ilike.%${q}%`);
    }
    switch(sort){
        case "price_asc":
            query = query.order("price", {
                ascending: true
            });
            break;
        case "price_desc":
            query = query.order("price", {
                ascending: false
            });
            break;
        default:
            query = query.order("created_at", {
                ascending: false
            });
    }
    if (cursor) {
        const { data: cursorListing } = await supabase.from("listings").select("created_at, price").eq("id", cursor).single();
        if (cursorListing) {
            switch(sort){
                case "price_asc":
                    query = query.gt("price", cursorListing.price);
                    break;
                case "price_desc":
                    query = query.lt("price", cursorListing.price);
                    break;
                default:
                    query = query.lt("created_at", cursorListing.created_at);
            }
        }
    }
    const { data, error } = await query;
    if (error) throw error;
    const hasMore = (data?.length ?? 0) > limit;
    const items = (data ?? []).slice(0, limit);
    const formatted = items.map((l)=>{
        const images = l.listing_images;
        const cover = images?.find((img)=>img.display_order === 0) ?? images?.[0];
        return {
            id: l.id,
            title: l.title,
            price: l.price,
            is_negotiable: l.is_negotiable,
            is_trade: l.is_trade,
            condition: l.condition,
            category: l.category,
            course_number: l.course_number,
            created_at: l.created_at,
            seller: l.seller,
            thumbnail: cover?.thumbnail_url ?? null
        };
    });
    return {
        data: formatted,
        nextCursor: hasMore ? items[items.length - 1].id : null
    };
}
async function getListingById(id, userId) {
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createServerClient"])();
    const { data: listing, error } = await supabase.from("listings").select(`*,
       seller:users!seller_id(id, display_name, avatar_url, bio, avg_rating, review_count, listing_count, created_at),
       listing_images(id, image_url, thumbnail_url, display_order)`).eq("id", id).neq("status", "removed").single();
    if (error || !listing) return null;
    let is_saved = false;
    if (userId) {
        const { data: saved } = await supabase.from("saved_items").select("id").eq("user_id", userId).eq("listing_id", id).single();
        is_saved = !!saved;
    }
    supabase.from("listings").update({
        view_count: listing.view_count + 1
    }).eq("id", id).then();
    const images = listing.listing_images;
    images.sort((a, b)=>a.display_order - b.display_order);
    return {
        ...listing,
        images,
        listing_images: undefined,
        is_saved
    };
}
}),
"[project]/backend/validations/listing.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createListingSchema",
    ()=>createListingSchema,
    "updateListingSchema",
    ()=>updateListingSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/index.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/index.js [app-route] (ecmascript)");
;
const categoryEnum = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].enum([
    "textbooks",
    "electronics",
    "furniture",
    "clothing",
    "tickets_events",
    "housing_subletting",
    "services",
    "free_stuff",
    "other"
]);
const conditionEnum = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].enum([
    "new",
    "like_new",
    "good",
    "fair",
    "poor"
]);
const createListingSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].object({
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].string().min(3).max(100).trim(),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].string().min(10).max(2000).trim(),
    category: categoryEnum,
    price: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].number().min(0).max(99999.99),
    is_negotiable: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].boolean(),
    is_trade: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].boolean(),
    condition: conditionEnum,
    course_number: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].string().max(20).trim().optional(),
    image_ids: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].string().uuid()).min(1).max(8)
});
const updateListingSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].object({
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].string().min(3).max(100).trim().optional(),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].string().min(10).max(2000).trim().optional(),
    category: categoryEnum.optional(),
    price: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].number().min(0).max(99999.99).optional(),
    is_negotiable: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].boolean().optional(),
    is_trade: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].boolean().optional(),
    condition: conditionEnum.optional(),
    course_number: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].string().max(20).trim().optional().nullable(),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].enum([
        "active",
        "sold"
    ]).optional(),
    sold_to: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["z"].string().uuid().optional()
});
}),
"[project]/desktop/src/app/api/listings/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$desktop$2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/desktop/src/lib/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$db$2f$listings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/backend/db/listings.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$validations$2f$listing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/backend/validations/listing.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/backend/supabase/server.ts [app-route] (ecmascript)");
;
;
;
;
;
async function GET(request) {
    try {
        const params = request.nextUrl.searchParams;
        const category = params.get("category");
        const q = params.get("q") || undefined;
        const sort = params.get("sort") || "newest";
        const cursor = params.get("cursor") || undefined;
        const limit = Math.min(Number(params.get("limit")) || 20, 50);
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$db$2f$listings$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getListingsFeed"])({
            category: category || undefined,
            q,
            sort,
            cursor,
            limit
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(result);
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Internal server error"
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$desktop$2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["auth"])();
        if (!session?.user?.id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Unauthorized"
            }, {
                status: 401
            });
        }
        const body = await request.json();
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$validations$2f$listing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createListingSchema"].safeParse(body);
        if (!parsed.success) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Invalid input",
                details: parsed.error.flatten()
            }, {
                status: 400
            });
        }
        const { image_ids, ...listingData } = parsed.data;
        const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$backend$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createServerClient"])();
        const { data: listing, error } = await supabase.from("listings").insert({
            ...listingData,
            seller_id: session.user.id
        }).select("*").single();
        if (error || !listing) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Failed to create listing"
            }, {
                status: 500
            });
        }
        if (image_ids.length > 0) {
            await supabase.from("listing_images").update({
                listing_id: listing.id
            }).in("id", image_ids);
            const imageUpdates = image_ids.map((imgId, idx)=>supabase.from("listing_images").update({
                    listing_id: listing.id,
                    display_order: idx
                }).eq("id", imgId));
            await Promise.all(imageUpdates);
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(listing, {
            status: 201
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Internal server error"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b6c2f5cc._.js.map