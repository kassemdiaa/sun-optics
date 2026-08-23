import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { VerifyEmail } from './pages/verify-email/verify-email';
import { ForgotPassword } from './pages/forgot-password/forgot-password';
import { Cart } from './pages/cart/cart';
import { Order } from './pages/myorders/order';
import { ProductDetails } from './pages/product-details/product-details';
import { Dashboard } from './pages/dashboard/dashboard';
import { Reviews } from './pages/reviews/reviews';
import { authGuard } from './guards/auth-guard';
import { Profile } from './pages/profile/profile';
import { adminGuard } from './guards/admin-guard';
import { OrderDetails } from './pages/order-details/order-details';
import { UserManegment } from './pages/user-manegment/user-manegment';
import { CategoryManegment } from './pages/category-manegment/category-manegment';
import { OrdersManegment } from './pages/orders-manegment/orders-manegment';
import { ReviewsManegment } from './pages/reviews-manegment/reviews-manegment';
import { ProductsManegment } from './pages/products-manegment/products-manegment';

export const routes: Routes = [
    { path: '', component: Home, pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'verify-email', component: VerifyEmail },
    { path: 'forgot-password', component: ForgotPassword },
    { path: 'cart', component: Cart, canActivate: [authGuard] },
    { path: 'myorders', component: Order, canActivate: [authGuard] },
    { path: 'order-details/:id', component: OrderDetails, canActivate: [authGuard] },
    { path: 'product-details/:id', component: ProductDetails },
    { path: 'dashboard', component: Dashboard, canActivate: [authGuard,adminGuard] },
    { path: 'user-manegment', component: UserManegment, canActivate: [authGuard,adminGuard] },
    { path: 'category-manegment', component: CategoryManegment, canActivate: [authGuard,adminGuard] },
    { path: 'orders-manegment', component: OrdersManegment, canActivate: [authGuard,adminGuard] },
    { path: 'reviews-manegment', component: ReviewsManegment, canActivate: [authGuard,adminGuard] },
    { path: 'products-manegment', component: ProductsManegment, canActivate: [authGuard,adminGuard] },
    { path: 'profile', component: Profile, canActivate: [authGuard] },
    { path: 'reviews', component: Reviews },
    { path: '**', redirectTo: '' }
];

