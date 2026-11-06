// Projects registry — the source of every project in the catalog.
//
// To add a project: create `src/content/projects/<slug>` exporting a Project,
// then import and register it here.

import type { Project } from '@/lib/types';

import ecommerce from './ecommerce';
import urlShortener from './url-shortener';
import realtimeChat from './realtime-chat';
import socialFeed from './social-feed';
import rideSharing from './ride-sharing';
import videoStreaming from './video-streaming';
import foodDelivery from './food-delivery';
import bookingReservations from './booking-reservations';
import bloggingCms from './blogging-cms';
import kanbanPm from './kanban-pm';
import codeEditor from './code-editor';
import musicStreaming from './music-streaming';
import photoSharing from './photo-sharing';
import notificationSystem from './notification-system';
import paymentGateway from './payment-gateway';
import searchAutocomplete from './search-autocomplete';
import jobBoard from './job-board';
import lms from './lms';
import iotTelemetry from './iot-telemetry';
import multiplayerGame from './multiplayer-game';

export const projects: Project[] = [
  ecommerce,
  realtimeChat,
  socialFeed,
  urlShortener,
  rideSharing,
  videoStreaming,
  foodDelivery,
  bookingReservations,
  bloggingCms,
  kanbanPm,
  codeEditor,
  musicStreaming,
  photoSharing,
  notificationSystem,
  paymentGateway,
  searchAutocomplete,
  jobBoard,
  lms,
  iotTelemetry,
  multiplayerGame,
] as Project[];

export default projects;
