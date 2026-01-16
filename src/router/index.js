import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../view/main/Login.vue'
import RegisterPage from '../view/main/Register.vue'
import DashboardPage from '../view/main/Dashboard.vue'
import Ticket from '../view/main/Ticket.vue'
import ResetPassword from '../view/main/ResetPassword.vue'

// Learner Views
import ExploreSkills from '../view/Learner/Explore.vue'
import MyCourses from '../view/Learner/MyCourse.vue'
import LearnerProfile from '../view/Learner/LearnerProfile.vue'
import CourseContent from '../view/Learner/CourseContent.vue'
import CommunicationHub from '../view/Learner/CommunicationHub.vue'
import Feedback from '../view/Learner/Feedback.vue'

// Admin Views
import AdminManageCourse from '../view/Admin/AdminManageCourse.vue'
import AdminManageResource from '../view/Admin/AdminManageResource.vue'
import AdminProfile from '../view/Admin/AdminProfile.vue'
import ManageUser from '../view/Admin/ManageUser.vue'
import Support from '../view/Admin/Support.vue'

// Skill Provider Views
import ManageContent from '../view/Skillprovider/ManageContent.vue'
import ManageCourseResource from '../view/Skillprovider/ManageCourseResource.vue'
import SkillproviderManageCourse from '../view/Skillprovider/SkillproviderManageCourse.vue'
import SkillproviderProfile from '../view/Skillprovider/SkillproviderProfile.vue'
import SkillproviderCommunicationHub from '../view/Skillprovider/ProviderCommunicationHub.vue'
import ViewFeedback from '../view/Skillprovider/ViewFeedback.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: LoginPage
  },
  {
    path: '/register',
    component: RegisterPage
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: DashboardPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/resetpassword',
    name: 'ResetPassword',
    component: ResetPassword,
  },

  //Admin
  {
    path: '/learner/explore',
    name: 'Explore',
    component: ExploreSkills,
    meta: { requiresAuth: true }
  },
  {
    path: '/learner/course',
    component: MyCourses,
    meta: { requiresAuth: true }
  },
  {
    path: '/learner/coursecontent/:courseID/:enrollmentID',
    name: 'CourseContent',
    component: CourseContent,
    meta: { requiresAuth: true }
  },
  {
    path: '/learner/communicationhub',
    component: CommunicationHub,
    meta: { requiresAuth: true }
  },
  {
    path: '/learner/feedback',
    component: Feedback,
    meta: { requiresAuth: true }
  },
  {
    path: '/learner/learnerprofile',
    component: LearnerProfile,
    meta: { requiresAuth: true }
  },
  {
    path: '/main/ticket',
    component: Ticket,
    meta: { requiresAuth: true }
  },

  // Skill Provider Routes
  {
    path: '/provider/managecontent',
    component: ManageContent,
    meta: { requiresAuth: true }
  },
  {
    path: '/provider/managecourseresource/:courseID',
    name: 'ManageCourseResource',
    component: ManageCourseResource,
    meta: { requiresAuth: true }
  },
  {
    path: '/provider/course',
    component: SkillproviderManageCourse,
    meta: { requiresAuth: true }
  },
  {
    path: '/provider/communicationhub',
    component: SkillproviderCommunicationHub,
    meta: { requiresAuth: true }
  },
  {
    path: '/provider/skillproviderprofile',
    component: SkillproviderProfile,
    meta: { requiresAuth: true }
  },
  {
    path: '/provider/viewfeedback',
    component: ViewFeedback,
    meta: { requiresAuth: true }
  },
  {
    path: '/main/ticket',
    component: Ticket,
    meta: { requiresAuth: true }
  },

  //Admin
  {
    path: '/admin/managecourse',
    component: AdminManageCourse,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/manageresource/:courseID',
    component: AdminManageResource,
    name: 'AdminManageResource',
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/adminprofile',
    component: AdminProfile,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/manageuser',
    component: ManageUser,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/support',
    component: Support,
    meta: { requiresAuth: true }
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router