'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { Banner, EventOffer, Review, MessageInquiry, GalleryItem, MAX_FEATURED_GALLERY, sortFeaturedGalleryItems } from '@/lib/db';
import { getAuthClient, isFirebaseConfigured } from '@/lib/firebase';
import {
  listBanners, addBanner, updateBanner, deleteBanner, reorderBanners,
  listEvents, addEvent, updateEvent, deleteEvent,
  listGallery, addGalleryItem, updateGalleryItem, deleteGalleryItem, deleteGalleryItems, setGalleryFeatured, reorderFeaturedGallery,
  listReviews, addReview, updateReview, setReviewApproval, deleteReview,
  listInquiries, deleteInquiry,
  uploadMedia,
} from '@/lib/firestore';
import { 
  Trash2, Plus, LogOut, CheckCircle, XCircle, Eye, 
  Settings, Image as ImageIcon, Briefcase, Star, MessageSquare, Images,
  ChevronUp, ChevronDown
} from 'lucide-react';

type Tab = 'banners' | 'events' | 'gallery' | 'reviews' | 'inquiries';

export default function AdminDashboard() {
  const router = useRouter();
  const [auth, setAuth] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('banners');
  
  // Data State
  const [banners, setBanners] = useState<Banner[]>([]);
  const [events, setEvents] = useState<EventOffer[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [messages, setMessages] = useState<MessageInquiry[]>([]);
  const [loading, setLoading] = useState(true);

  // Form States - Banner
  const [editBannerId, setEditBannerId] = useState<string | null>(null);
  const [bannerUrl, setBannerUrl] = useState('');
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSubtitle, setBannerSubtitle] = useState('');
  const [bannerType, setBannerType] = useState<'image' | 'video'>('image');
  const [bannerUploading, setBannerUploading] = useState(false);
  
  // Form States - Event
  const [editEventId, setEditEventId] = useState<string | null>(null);
  const [eventTitle, setEventTitle] = useState('');
  const [eventImage, setEventImage] = useState('');
  const [eventFile, setEventFile] = useState<File | null>(null);
  const [eventDescription, setEventDescription] = useState('');
  const [eventScope, setEventScope] = useState('');
  const [eventUploading, setEventUploading] = useState(false);

  // Form States - Gallery
  const [editGalleryId, setEditGalleryId] = useState<string | null>(null);
  const [galleryCategory, setGalleryCategory] = useState('');
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryUrl, setGalleryUrl] = useState('');
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [galleryUploading, setGalleryUploading] = useState(false);
  const [selectedGalleryIds, setSelectedGalleryIds] = useState<string[]>([]);
  const [galleryBulkDeleting, setGalleryBulkDeleting] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'featured' | string>('all');

  // Form States - Review
  const [editReviewId, setEditReviewId] = useState<string | null>(null);
  const [reviewCompany, setReviewCompany] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewApproved, setReviewApproved] = useState(true);

  // Active Inquiry detail modal
  const [activeMessage, setActiveMessage] = useState<MessageInquiry | null>(null);

  // Status notifications
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const showStatus = (msg: string, isError = false) => {
    if (isError) {
      setErrorMsg(msg);
      setTimeout(() => setErrorMsg(''), 4000);
    } else {
      setSuccessMsg(msg);
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [bannersData, eventsData, galleryData, reviewsData, inquiriesData] = await Promise.all([
        listBanners(),
        listEvents(),
        listGallery(),
        listReviews(),
        listInquiries(),
      ]);

      setBanners(bannersData);
      setEvents(eventsData);
      setGalleryItems(galleryData);
      setReviews(reviewsData);
      setMessages(inquiriesData);
    } catch {
      showStatus('Error pulling fresh state from Firestore.', true);
    } finally {
      setLoading(false);
    }
  };

  // Auth checking
  useEffect(() => {
    if (isFirebaseConfigured) {
      const authClient = getAuthClient();
      if (!authClient) return;
      const unsubscribe = onAuthStateChanged(authClient, (user) => {
        if (!user) {
          router.push('/admin/login');
        } else {
          setAuth(true);
          fetchData();
        }
      });
      return () => unsubscribe();
    }

    // Legacy mock session (only while Firebase is not configured)
    const token = localStorage.getItem('swk_admin_token');
    if (token !== 'authenticated') {
      router.push('/admin/login');
    } else {
      setTimeout(() => {
        setAuth(true);
        fetchData();
      }, 0);
    }
  }, [router]);

  const handleLogout = async () => {
    if (isFirebaseConfigured) {
      const authClient = getAuthClient();
      if (authClient) await signOut(authClient);
    }
    localStorage.removeItem('swk_admin_token');
    router.push('/admin/login');
  };

  // CRUD Banner
  const resetBannerForm = () => {
    setEditBannerId(null);
    setBannerUrl('');
    setBannerFile(null);
    setBannerTitle('');
    setBannerSubtitle('');
    setBannerType('image');
  };

  const handleSaveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bannerUrl && !bannerFile) return;

    try {
      setBannerUploading(true);
      let mediaUrl = bannerUrl;
      if (bannerFile) {
        mediaUrl = await uploadMedia(bannerFile, 'banners');
      }

      // Auto-detect video media so a wrong radio selection can't break the slide
      const isVideo =
        bannerFile?.type.startsWith('video/') ||
        /\.(mp4|webm|mov)(\?|$)/i.test(mediaUrl) ||
        bannerType === 'video';

      const payload = {
        url: mediaUrl,
        title: bannerTitle || 'UNRIVALED ELEGANCE',
        subtitle: bannerSubtitle,
        type: (isVideo ? 'video' : 'image') as 'video' | 'image',
      };

      if (editBannerId) {
        const existing = banners.find((b) => b.id === editBannerId);
        await updateBanner(editBannerId, {
          ...payload,
          ...(typeof existing?.order === 'number' ? { order: existing.order } : {}),
        });
      } else {
        const nextOrder =
          banners.length === 0
            ? 0
            : Math.max(...banners.map((b, i) => (typeof b.order === 'number' ? b.order : i))) + 1;
        await addBanner({ ...payload, order: nextOrder });
      }

      const wasEditing = Boolean(editBannerId);
      resetBannerForm();
      await fetchData();
      showStatus(wasEditing ? 'Banner updated successfully.' : 'Banner added successfully.');
    } catch {
      showStatus(`Error ${editBannerId ? 'updating' : 'adding'} banner.`, true);
    } finally {
      setBannerUploading(false);
    }
  };

  const handleEditBannerClick = (banner: Banner) => {
    setEditBannerId(banner.id);
    setBannerUrl(banner.url);
    setBannerFile(null);
    setBannerTitle(banner.title);
    setBannerSubtitle(banner.subtitle);
    setBannerType(banner.type);
    document.getElementById('banner-form-top')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteBanner = async (id: string) => {
    if (!confirm('Are you sure you want to delete this banner?')) return;
    try {
      await deleteBanner(id);
      fetchData();
      showStatus('Banner deleted successfully.');
    } catch {
      showStatus('Error deleting banner.', true);
    }
  };

  const handleMoveBanner = async (id: string, direction: -1 | 1) => {
    const index = banners.findIndex((b) => b.id === id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= banners.length) return;

    const next = [...banners];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    const withOrder = next.map((b, i) => ({ ...b, order: i }));
    setBanners(withOrder);

    try {
      await reorderBanners(withOrder.map((b) => b.id));
      showStatus('Banner order updated.');
    } catch {
      fetchData();
      showStatus('Error updating banner order.', true);
    }
  };

  // CRUD Event
  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle || !eventDescription) return;

    try {
      setEventUploading(true);
      let imageUrl = eventImage;
      if (eventFile) {
        imageUrl = await uploadMedia(eventFile, 'events');
      }

      const payload = {
        title: eventTitle,
        image: imageUrl || 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
        description: eventDescription,
        scope: eventScope,
      };

      if (editEventId) {
        await updateEvent(editEventId, payload);
      } else {
        await addEvent(payload);
      }

      setEditEventId(null);
      setEventTitle('');
      setEventImage('');
      setEventFile(null);
      setEventDescription('');
      setEventScope('');
      fetchData();
      showStatus(editEventId ? 'Event updated successfully.' : 'Event created successfully.');
    } catch {
      showStatus('Error saving event details.', true);
    } finally {
      setEventUploading(false);
    }
  };

  const handleEditEventClick = (evt: EventOffer) => {
    setEditEventId(evt.id);
    setEventTitle(evt.title);
    setEventImage(evt.image);
    setEventDescription(evt.description);
    setEventScope(evt.scope);
    // Scroll to form
    const formElem = document.getElementById('event-form-top');
    formElem?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteEvent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event? This will remove it from the public directory.')) return;
    try {
      await deleteEvent(id);
      fetchData();
      showStatus('Event removed successfully.');
    } catch {
      showStatus('Error removing event.', true);
    }
  };

  // CRUD Gallery
  const resetGalleryForm = () => {
    setEditGalleryId(null);
    setGalleryCategory('');
    setGalleryTitle('');
    setGalleryUrl('');
    setGalleryFiles([]);
  };

  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryCategory.trim()) return;
    if (!galleryUrl && galleryFiles.length === 0) return;

    try {
      setGalleryUploading(true);
      const category = galleryCategory.trim().toUpperCase();
      const title = galleryTitle.trim();

      if (editGalleryId) {
        let imageUrl = galleryUrl;
        if (galleryFiles[0]) {
          imageUrl = await uploadMedia(galleryFiles[0], 'gallery');
        }
        const existing = galleryItems.find((item) => item.id === editGalleryId);
        await updateGalleryItem(editGalleryId, {
          url: imageUrl,
          category,
          title,
          featured: existing?.featured ?? false,
          ...(typeof existing?.featuredOrder === 'number'
            ? { featuredOrder: existing.featuredOrder }
            : {}),
        });
        resetGalleryForm();
        await fetchData();
        showStatus('Gallery photo updated.');
        return;
      }

      if (galleryFiles.length > 0) {
        for (const file of galleryFiles) {
          const imageUrl = await uploadMedia(file, 'gallery');
          await addGalleryItem({ url: imageUrl, category, title, featured: false });
        }
        resetGalleryForm();
        await fetchData();
        showStatus(
          galleryFiles.length === 1
            ? 'Gallery photo added.'
            : `${galleryFiles.length} gallery photos added.`
        );
        return;
      }

      await addGalleryItem({ url: galleryUrl, category, title, featured: false });
      resetGalleryForm();
      await fetchData();
      showStatus('Gallery photo added.');
    } catch {
      showStatus(`Error ${editGalleryId ? 'updating' : 'adding'} gallery photo.`, true);
    } finally {
      setGalleryUploading(false);
    }
  };

  const handleEditGalleryClick = (item: GalleryItem) => {
    setEditGalleryId(item.id);
    setGalleryCategory(item.category);
    setGalleryTitle(item.title);
    setGalleryUrl(item.url);
    setGalleryFiles([]);
    document.getElementById('gallery-form-top')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteGallery = async (id: string) => {
    if (!confirm('Remove this photo from the public gallery?')) return;
    try {
      await deleteGalleryItem(id);
      setSelectedGalleryIds((prev) => prev.filter((selectedId) => selectedId !== id));
      fetchData();
      showStatus('Gallery photo removed.');
    } catch {
      showStatus('Error removing gallery photo.', true);
    }
  };

  const toggleGallerySelection = (id: string) => {
    setSelectedGalleryIds((prev) =>
      prev.includes(id) ? prev.filter((selectedId) => selectedId !== id) : [...prev, id]
    );
  };

  const featuredGalleryItems = sortFeaturedGalleryItems(galleryItems);
  const featuredCount = featuredGalleryItems.length;
  const galleryCategories = Array.from(
    new Set(galleryItems.map((item) => item.category).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  const filteredGalleryItems =
    galleryFilter === 'all'
      ? galleryItems
      : galleryFilter === 'featured'
        ? featuredGalleryItems
        : galleryItems.filter((item) => item.category === galleryFilter);

  const allFilteredSelected =
    filteredGalleryItems.length > 0 &&
    filteredGalleryItems.every((item) => selectedGalleryIds.includes(item.id));

  const toggleSelectAllGallery = () => {
    if (allFilteredSelected) {
      setSelectedGalleryIds((prev) =>
        prev.filter((id) => !filteredGalleryItems.some((item) => item.id === id))
      );
      return;
    }
    setSelectedGalleryIds((prev) => [
      ...new Set([...prev, ...filteredGalleryItems.map((item) => item.id)]),
    ]);
  };

  const handleBulkDeleteGallery = async () => {
    if (selectedGalleryIds.length === 0) return;
    const count = selectedGalleryIds.length;
    if (
      !confirm(
        `Remove ${count} selected photo${count === 1 ? '' : 's'} from the public gallery? This cannot be undone.`
      )
    ) {
      return;
    }

    try {
      setGalleryBulkDeleting(true);
      await deleteGalleryItems(selectedGalleryIds);
      setSelectedGalleryIds([]);
      fetchData();
      showStatus(
        count === 1 ? 'Gallery photo removed.' : `${count} gallery photos removed.`
      );
    } catch {
      showStatus('Error removing selected gallery photos.', true);
    } finally {
      setGalleryBulkDeleting(false);
    }
  };

  const handleToggleGalleryFeatured = async (item: GalleryItem) => {
    if (!item.featured && featuredCount >= MAX_FEATURED_GALLERY) {
      showStatus(`Maximum ${MAX_FEATURED_GALLERY} featured photos allowed on the homepage.`, true);
      return;
    }

    try {
      await setGalleryFeatured(item.id, !item.featured);
      fetchData();
      showStatus(
        !item.featured
          ? 'Photo featured on homepage.'
          : 'Photo removed from homepage feature.'
      );
    } catch {
      showStatus('Error updating featured status.', true);
    }
  };

  const handleMoveFeaturedGallery = async (id: string, direction: -1 | 1) => {
    const index = featuredGalleryItems.findIndex((item) => item.id === id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= featuredGalleryItems.length) return;

    const next = [...featuredGalleryItems];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    const withOrder = next.map((entry, i) => ({ ...entry, featuredOrder: i }));

    setGalleryItems((prev) =>
      prev.map((entry) => {
        const updated = withOrder.find((f) => f.id === entry.id);
        return updated
          ? { ...entry, featured: true, featuredOrder: updated.featuredOrder }
          : entry;
      })
    );

    try {
      await reorderFeaturedGallery(withOrder.map((entry) => entry.id));
      showStatus('Featured order updated.');
    } catch {
      fetchData();
      showStatus('Error updating featured order.', true);
    }
  };

  // CRUD Review
  // CRUD Review
  const resetReviewForm = () => {
    setEditReviewId(null);
    setReviewCompany('');
    setReviewRating(5);
    setReviewText('');
    setReviewApproved(true);
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewCompany || !reviewText) return;

    try {
      const payload = {
        company: reviewCompany,
        rating: reviewRating,
        text: reviewText,
        approved: reviewApproved,
      };

      if (editReviewId) {
        await updateReview(editReviewId, payload);
      } else {
        await addReview({ ...payload, approved: true });
      }

      resetReviewForm();
      fetchData();
      showStatus(editReviewId ? 'Testimonial updated successfully.' : 'Testimonial cataloged successfully.');
    } catch {
      showStatus(editReviewId ? 'Error updating testimonial.' : 'Error cataloging testimonial.', true);
    }
  };

  const handleEditReviewClick = (review: Review) => {
    setEditReviewId(review.id);
    setReviewCompany(review.company);
    setReviewRating(review.rating);
    setReviewText(review.text);
    setReviewApproved(review.approved);
    document.getElementById('review-form-top')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleReviewApproval = async (review: Review) => {
    try {
      await setReviewApproval(review.id, !review.approved);
      fetchData();
      showStatus(`Testimonial ${!review.approved ? 'approved' : 'hidden'} successfully.`);
    } catch {
      showStatus('Error changing approval state.', true);
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!confirm('Delete this review permanently?')) return;
    try {
      await deleteReview(id);
      if (editReviewId === id) resetReviewForm();
      fetchData();
      showStatus('Review removed successfully.');
    } catch {
      showStatus('Error deleting review.', true);
    }
  };

  // CRUD Inquiry (Messages)
  const handleDeleteMessage = async (id: string) => {
    if (!confirm('Archive and delete this message submission?')) return;
    try {
      await deleteInquiry(id);
      if (activeMessage?.id === id) setActiveMessage(null);
      fetchData();
      showStatus('Message archived.');
    } catch {
      showStatus('Error deleting message.', true);
    }
  };

  if (!auth) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <span className="font-sans text-xs tracking-widest text-black/60 uppercase">
          Verifying Console Credentials...
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans pb-24">
      {/* Top Banner Bar */}
      <header className="border-b border-black/10 bg-white py-6 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <div className="flex items-baseline">
            <h1 className="font-serif text-2xl font-bold tracking-widest normal-case">SwK</h1>
            <span className="font-sans text-[10px] tracking-[0.2em] text-black/50 ml-2 uppercase font-semibold">
              Admin Console
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <Link 
              href="/" 
              className="text-xs tracking-widest hover:underline uppercase"
            >
              Live Website
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-xs tracking-widest bg-black text-white hover:bg-neutral-900 py-2.5 px-5 border border-black hover:bg-transparent hover:text-black transition-colors uppercase font-medium"
            >
              <LogOut size={13} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="w-full max-w-7xl mx-auto px-6 sm:px-12 mt-12 pb-16">
        {/* Status Messages */}
        {successMsg && (
          <div className="mb-6 bg-black text-white text-xs py-3 px-6 uppercase tracking-wider animate-fade-in border border-black">
            {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="mb-6 bg-red-950/10 border border-red-900/20 text-red-900 text-xs py-3 px-6 uppercase tracking-wider animate-fade-in">
            {errorMsg}
          </div>
        )}

        {/* Tab Controls */}
        <div className="flex flex-wrap border-b border-black/10 mb-10 gap-2 sticky top-[73px] z-30 bg-white">
          {[
            { id: 'banners', name: 'Banners', icon: <ImageIcon size={14} /> },
            { id: 'events', name: 'Events CRUD', icon: <Briefcase size={14} /> },
            { id: 'gallery', name: 'Gallery', icon: <Images size={14} /> },
            { id: 'reviews', name: 'Reviews CMS', icon: <Star size={14} /> },
            { id: 'inquiries', name: 'Inquiries Log', icon: <MessageSquare size={14} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex items-center space-x-2 py-4 px-6 font-sans text-xs tracking-widest uppercase transition-all border-b-2 -mb-[2px] ${
                activeTab === tab.id
                  ? 'border-black text-black font-semibold'
                  : 'border-transparent text-black/40 hover:text-black hover:border-black/30'
              }`}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-24 text-center">
            <span className="font-sans text-xs tracking-[0.25em] text-black/40 uppercase animate-pulse">
              Syncing dynamic records...
            </span>
          </div>
        ) : (
          <div className="space-y-12">
            
            {/* TABS CONTAINER */}

            {/* TAB: BANNERS */}
            {activeTab === 'banners' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Form to add or edit */}
                <div id="banner-form-top" className="lg:col-span-5 border border-black/10 p-8 bg-black/2.5">
                  <h3 className="font-serif text-xl font-bold uppercase tracking-wider mb-6">
                    {editBannerId ? 'Edit Slider Item' : 'Add Slider Medium'}
                  </h3>
                  <form onSubmit={handleSaveBanner} className="space-y-5">
                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Media Type</label>
                      <div className="flex space-x-6">
                        <label className="inline-flex items-center cursor-pointer text-xs uppercase tracking-wider">
                          <input 
                            type="radio" 
                            checked={bannerType === 'image'} 
                            onChange={() => setBannerType('image')} 
                            className="mr-2 accent-black" 
                          />
                          Image
                        </label>
                        <label className="inline-flex items-center cursor-pointer text-xs uppercase tracking-wider">
                          <input 
                            type="radio" 
                            checked={bannerType === 'video'} 
                            onChange={() => setBannerType('video')} 
                            className="mr-2 accent-black" 
                          />
                          Video MP4
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Upload Media File</label>
                      <input 
                        type="file"
                        accept={bannerType === 'video' ? 'video/mp4,video/webm' : 'image/*'}
                        onChange={(e) => setBannerFile(e.target.files?.[0] || null)}
                        className="w-full text-xs text-black/70 file:mr-4 file:py-2 file:px-4 file:border file:border-black/20 file:bg-transparent file:text-[10px] file:tracking-widest file:uppercase file:cursor-pointer hover:file:border-black transition-colors"
                      />
                      <p className="mt-1 text-[9px] text-black/40 tracking-wide uppercase">Images compressed to WebP · Stored in Firebase Storage</p>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Or Media URL</label>
                      <input 
                        type="url" 
                        placeholder="https://images.unsplash.com/..." 
                        value={bannerUrl}
                        onChange={(e) => setBannerUrl(e.target.value)}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm focus:outline-none placeholder:text-black/30 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Header Title</label>
                      <input 
                        type="text" 
                        placeholder="e.g. UNRIVALED DESIGN" 
                        value={bannerTitle}
                        onChange={(e) => setBannerTitle(e.target.value)}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm focus:outline-none placeholder:text-black/30 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Subtitle / Tagline</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Luxury Event Curators" 
                        value={bannerSubtitle}
                        onChange={(e) => setBannerSubtitle(e.target.value)}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm focus:outline-none placeholder:text-black/30 transition-colors"
                      />
                    </div>

                    <div className="flex gap-3">
                      <button 
                        type="submit"
                        disabled={bannerUploading}
                        className="flex-1 bg-black text-white hover:bg-neutral-900 disabled:bg-neutral-700 border border-black hover:bg-transparent hover:text-black py-3 px-6 text-xs tracking-widest uppercase transition-all font-semibold"
                      >
                        {bannerUploading ? 'Saving...' : editBannerId ? 'Save Changes' : 'Add Slide'}
                      </button>
                      {editBannerId && (
                        <button
                          type="button"
                          onClick={resetBannerForm}
                          disabled={bannerUploading}
                          className="border border-black/20 hover:border-black py-3 px-5 text-xs tracking-widest uppercase transition-all"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* List banners */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                    <h3 className="font-serif text-xl font-bold uppercase tracking-wider">
                      Active Slider Items ({banners.length})
                    </h3>
                    <p className="font-sans text-[10px] tracking-widest text-black/45 uppercase">
                      Use arrows to set homepage order
                    </p>
                  </div>
                  {banners.length === 0 ? (
                    <p className="text-sm font-light text-black/40">No slider banners created.</p>
                  ) : (
                    <div className="space-y-4">
                      {banners.map((b, index) => (
                        <div
                          key={b.id}
                          className="border border-black/10 p-4 bg-white/20 flex flex-col sm:flex-row gap-4"
                        >
                          <div className="relative aspect-video sm:aspect-auto sm:w-40 sm:h-24 shrink-0 overflow-hidden bg-black border border-black/10">
                            {b.type === 'video' ? (
                              <video src={b.url} muted className="w-full h-full object-cover opacity-80" />
                            ) : (
                              <img src={b.url} alt={b.title} className="w-full h-full object-cover" />
                            )}
                            <span className="absolute top-2 left-2 bg-black text-white text-[8px] tracking-widest py-1 px-2 uppercase">
                              {String(index + 1).padStart(2, '0')} · {b.type}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0 space-y-1">
                            <h4 className="font-serif text-sm font-semibold uppercase">{b.title}</h4>
                            <p className="text-[10px] tracking-wide text-black/60 truncate">{b.subtitle}</p>
                            <p className="text-[9px] text-black/40 truncate">{b.url}</p>
                          </div>

                          <div className="flex sm:flex-col gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleMoveBanner(b.id, -1)}
                              disabled={index === 0}
                              className="inline-flex items-center justify-center gap-1 border border-black/20 hover:border-black disabled:opacity-30 disabled:cursor-not-allowed text-[10px] tracking-widest uppercase py-2 px-3 transition-colors"
                              aria-label="Move banner earlier"
                            >
                              <ChevronUp size={12} />
                              Up
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveBanner(b.id, 1)}
                              disabled={index === banners.length - 1}
                              className="inline-flex items-center justify-center gap-1 border border-black/20 hover:border-black disabled:opacity-30 disabled:cursor-not-allowed text-[10px] tracking-widest uppercase py-2 px-3 transition-colors"
                              aria-label="Move banner later"
                            >
                              <ChevronDown size={12} />
                              Down
                            </button>
                            <button
                              type="button"
                              onClick={() => handleEditBannerClick(b)}
                              className="text-center border border-black/20 hover:border-black text-[10px] tracking-widest py-2 px-3 transition-colors uppercase"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteBanner(b.id)}
                              className="inline-flex items-center justify-center gap-1 text-[10px] tracking-widest border border-red-900/30 text-red-950 hover:bg-red-900 hover:text-white py-2 px-3 transition-all uppercase"
                            >
                              <Trash2 size={12} />
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB: EVENTS CRUD */}
            {activeTab === 'events' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Event Form */}
                <div id="event-form-top" className="lg:col-span-5 border border-black/10 p-8 bg-black/2.5">
                  <h3 className="font-serif text-xl font-bold uppercase tracking-wider mb-6">
                    {editEventId ? 'Edit Offering Record' : 'Create Event Offering'}
                  </h3>
                  
                  <form onSubmit={handleSaveEvent} className="space-y-5">
                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Event Title *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Corporate Galas & Summits" 
                        value={eventTitle}
                        onChange={(e) => setEventTitle(e.target.value)}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm focus:outline-none placeholder:text-black/30 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Upload Cover Image</label>
                      <input 
                        type="file"
                        accept="image/*"
                        onChange={(e) => setEventFile(e.target.files?.[0] || null)}
                        className="w-full text-xs text-black/70 file:mr-4 file:py-2 file:px-4 file:border file:border-black/20 file:bg-transparent file:text-[10px] file:tracking-widest file:uppercase file:cursor-pointer hover:file:border-black transition-colors"
                      />
                      <p className="mt-1 text-[9px] text-black/40 tracking-wide uppercase">Images compressed to WebP · Stored in Firebase Storage</p>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Or Cover Image URL</label>
                      <input 
                        type="url" 
                        placeholder="https://images.unsplash.com/..." 
                        value={eventImage}
                        onChange={(e) => setEventImage(e.target.value)}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm focus:outline-none placeholder:text-black/30 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Description *</label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="Summarize the planning workflow, AV setups, and bespoke catering elements..." 
                        value={eventDescription}
                        onChange={(e) => setEventDescription(e.target.value)}
                        className="w-full bg-transparent border border-black/10 focus:border-black p-3 text-sm focus:outline-none placeholder:text-black/30 resize-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Scope Deliverables (bulleted/spaced)</label>
                      <input 
                        type="text" 
                        placeholder="Concept Design • Venue Sourcing • Audio-Visual" 
                        value={eventScope}
                        onChange={(e) => setEventScope(e.target.value)}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm focus:outline-none placeholder:text-black/30 transition-colors"
                      />
                    </div>

                    <div className="flex space-x-4">
                      <button 
                        type="submit"
                        disabled={eventUploading}
                        className="flex-1 bg-black text-white hover:bg-neutral-900 disabled:bg-neutral-700 border border-black hover:bg-transparent hover:text-black py-3 px-6 text-xs tracking-widest uppercase transition-all font-semibold"
                      >
                        {eventUploading ? 'Saving...' : editEventId ? 'Save Edits' : 'Publish Offering'}
                      </button>
                      
                      {editEventId && (
                        <button 
                          type="button"
                          onClick={() => {
                            setEditEventId(null);
                            setEventTitle('');
                            setEventImage('');
                            setEventFile(null);
                            setEventDescription('');
                            setEventScope('');
                          }}
                          className="bg-transparent border border-black/20 hover:border-black py-3 px-6 text-xs tracking-widest uppercase transition-all"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Event Directory */}
                <div className="lg:col-span-7 space-y-6">
                  <h3 className="font-serif text-xl font-bold uppercase tracking-wider">Directory Items ({events.length})</h3>
                  {events.length === 0 ? (
                    <p className="text-sm font-light text-black/40">No event records created.</p>
                  ) : (
                    <div className="space-y-4">
                      {events.map((evt) => (
                        <div 
                          key={evt.id} 
                          className="border border-black/10 p-5 bg-white/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
                        >
                          <div className="flex items-center space-x-4 flex-1">
                            <img 
                              src={evt.image} 
                              alt={evt.title} 
                              className="w-16 h-16 object-cover border border-black/10 bg-neutral-200" 
                            />
                            <div className="space-y-1">
                              <h4 className="font-serif text-sm font-semibold uppercase">{evt.title}</h4>
                              <p className="text-[11px] text-black/60 font-light line-clamp-2 leading-relaxed">{evt.description}</p>
                              <p className="text-[9px] tracking-wide text-black/45">{evt.scope}</p>
                            </div>
                          </div>
                          
                          <div className="flex md:flex-col gap-2 w-full md:w-auto">
                            <button
                              onClick={() => handleEditEventClick(evt)}
                              className="flex-1 md:flex-none text-center bg-transparent border border-black/20 hover:border-black text-[10px] tracking-widest uppercase py-2 px-4 transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteEvent(evt.id)}
                              className="flex-1 md:flex-none text-center bg-transparent border border-red-900/30 text-red-950 hover:bg-red-900 hover:text-white text-[10px] tracking-widest uppercase py-2 px-4 transition-all"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB: REVIEWS CMS */}
            {activeTab === 'reviews' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Form to add testimonial */}
                <div id="review-form-top" className="lg:col-span-5 border border-black/10 p-8 bg-black/2.5">
                  <h3 className="font-serif text-xl font-bold uppercase tracking-wider mb-6">
                    {editReviewId ? 'Edit Testimonial' : 'Catalog Testimonial'}
                  </h3>
                  <form onSubmit={handleSaveReview} className="space-y-5">
                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Corporate Sponsor / Company Name *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Zenith Global Ventures" 
                        value={reviewCompany}
                        onChange={(e) => setReviewCompany(e.target.value)}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm focus:outline-none placeholder:text-black/30 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Rating Scale *</label>
                      <select
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm focus:outline-none text-black cursor-pointer transition-colors"
                      >
                        <option value={5} className="bg-white">5 Stars (Recommended)</option>
                        <option value={4} className="bg-white">4 Stars</option>
                        <option value={3} className="bg-white">3 Stars</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Client Testimonial Words *</label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="Describe their feedback regarding planning precision..." 
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        className="w-full bg-transparent border border-black/10 focus:border-black p-3 text-sm focus:outline-none placeholder:text-black/30 resize-none transition-colors"
                      />
                    </div>

                    <div className="flex gap-3">
                      <button 
                        type="submit"
                        className="flex-1 bg-black text-white hover:bg-neutral-900 border border-black hover:bg-transparent hover:text-black py-3 px-6 text-xs tracking-widest uppercase transition-all font-semibold"
                      >
                        {editReviewId ? 'Save Changes' : 'Publish Testimonial'}
                      </button>
                      {editReviewId && (
                        <button
                          type="button"
                          onClick={resetReviewForm}
                          className="border border-black/20 hover:border-black py-3 px-5 text-xs tracking-widest uppercase transition-all"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* List testimonials */}
                <div className="lg:col-span-7 space-y-6">
                  <h3 className="font-serif text-xl font-bold uppercase tracking-wider">Testimonials Log ({reviews.length})</h3>
                  {reviews.length === 0 ? (
                    <p className="text-sm font-light text-black/40">No testimonials cataloged.</p>
                  ) : (
                    <div className="space-y-4">
                      {reviews.map((rev) => (
                        <div 
                          key={rev.id} 
                          className="border border-black/10 p-5 bg-white/20 flex flex-col justify-between space-y-4"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-sans text-xs tracking-wider uppercase font-semibold">{rev.company}</h4>
                              <div className="flex mt-1 text-black">
                                {Array.from({ length: rev.rating }).map((_, i) => (
                                  <Star key={i} size={10} className="fill-black" />
                                ))}
                              </div>
                            </div>
                            <button
                              onClick={() => handleToggleReviewApproval(rev)}
                              className={`flex items-center space-x-1.5 text-[9px] tracking-widest uppercase py-1 px-3 border transition-colors ${
                                rev.approved 
                                  ? 'bg-black text-white border-black hover:bg-transparent hover:text-black' 
                                  : 'bg-transparent text-black/55 border-black/20 hover:border-black'
                              }`}
                            >
                              {rev.approved ? <CheckCircle size={10} /> : <XCircle size={10} />}
                              <span>{rev.approved ? 'Approved' : 'Pending Approval'}</span>
                            </button>
                          </div>

                          <p className="font-serif text-xs font-light italic leading-relaxed text-black/80">&ldquo;{rev.text}&rdquo;</p>
                          
                          <div className="pt-2 flex justify-end gap-4">
                            <button
                              onClick={() => handleEditReviewClick(rev)}
                              className="text-[9px] tracking-widest uppercase text-black/70 hover:text-black hover:underline"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteReview(rev.id)}
                              className="text-[9px] tracking-widest uppercase text-red-900 hover:underline flex items-center space-x-1"
                            >
                              <Trash2 size={10} />
                              <span>Delete Review</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB: GALLERY */}
            {activeTab === 'gallery' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div id="gallery-form-top" className="lg:col-span-5 self-start h-fit border border-black/10 p-8 bg-black/2.5">
                  <h3 className="font-serif text-xl font-bold uppercase tracking-wider mb-6">
                    {editGalleryId ? 'Edit Gallery Photo' : 'Add Gallery Photos'}
                  </h3>

                  <form onSubmit={handleSaveGallery} className="space-y-5">
                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Event Category *</label>
                      <input
                        type="text"
                        required
                        list="gallery-category-suggestions"
                        placeholder="e.g. Weddings, Corporate, Galas"
                        value={galleryCategory}
                        onChange={(e) => setGalleryCategory(e.target.value)}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm focus:outline-none placeholder:text-black/30 transition-colors"
                      />
                      <datalist id="gallery-category-suggestions">
                        {Array.from(new Set(galleryItems.map((item) => item.category))).map((cat) => (
                          <option key={cat} value={cat} />
                        ))}
                      </datalist>
                      <p className="mt-1 text-[9px] text-black/40 tracking-wide uppercase">
                        New categories appear in the gallery page filter
                      </p>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">Event Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Grand Ballroom Entrance (optional)"
                        value={galleryTitle}
                        onChange={(e) => setGalleryTitle(e.target.value)}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm focus:outline-none placeholder:text-black/30 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">
                        {editGalleryId ? 'Replace Photo' : 'Upload Photos'}
                      </label>
                      <input
                        key={editGalleryId ?? 'new-gallery'}
                        type="file"
                        accept="image/*"
                        multiple={!editGalleryId}
                        onChange={(e) => {
                          const selected = Array.from(e.target.files || []);
                          setGalleryFiles(editGalleryId ? selected.slice(0, 1) : selected);
                        }}
                        className="w-full text-xs text-black/70 file:mr-4 file:py-2 file:px-4 file:border file:border-black/20 file:bg-transparent file:text-[10px] file:tracking-widest file:uppercase file:cursor-pointer hover:file:border-black transition-colors"
                      />
                      {galleryFiles.length > 0 && (
                        <div className="mt-3 space-y-2">
                          <p className="text-[9px] text-black/50 tracking-wide uppercase">
                            {galleryFiles.length} file{galleryFiles.length === 1 ? '' : 's'} selected
                          </p>
                          <ul className="max-h-28 overflow-y-auto space-y-1 border border-black/10 p-2">
                            {galleryFiles.map((file, index) => (
                              <li
                                key={`${file.name}-${file.lastModified}-${index}`}
                                className="flex items-center justify-between gap-3 text-[10px] text-black/70"
                              >
                                <span className="truncate">{file.name}</span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setGalleryFiles((prev) => prev.filter((_, i) => i !== index))
                                  }
                                  className="shrink-0 uppercase tracking-wider text-red-900 hover:underline"
                                >
                                  Remove
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <p className="mt-1 text-[9px] text-black/40 tracking-wide uppercase">
                        {editGalleryId
                          ? 'Images compressed to WebP · Stored in Firebase Storage'
                          : 'Select multiple images · Compressed to WebP · Stored in Firebase Storage'}
                      </p>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider text-black/60 uppercase mb-2">
                        {galleryFiles.length > 0 ? 'Or Photo URL (ignored when files selected)' : 'Or Photo URL'}
                      </label>
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/..."
                        value={galleryUrl}
                        onChange={(e) => setGalleryUrl(e.target.value)}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm focus:outline-none placeholder:text-black/30 transition-colors"
                      />
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={galleryUploading}
                        className="flex-1 bg-black text-white hover:bg-neutral-900 disabled:bg-neutral-700 border border-black hover:bg-transparent hover:text-black py-3 px-6 text-xs tracking-widest uppercase transition-all font-semibold"
                      >
                        {galleryUploading
                          ? 'Saving...'
                          : editGalleryId
                            ? 'Save Changes'
                            : galleryFiles.length > 1
                              ? `Publish ${galleryFiles.length} Photos`
                              : 'Publish Photo'}
                      </button>
                      {editGalleryId && (
                        <button
                          type="button"
                          onClick={resetGalleryForm}
                          disabled={galleryUploading}
                          className="border border-black/20 hover:border-black py-3 px-5 text-xs tracking-widest uppercase transition-all"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                      <h3 className="font-serif text-xl font-bold uppercase tracking-wider">
                        Gallery Photos ({filteredGalleryItems.length}
                        {galleryFilter !== 'all' ? ` / ${galleryItems.length}` : ''})
                      </h3>
                      <p className="font-sans text-[10px] tracking-widest text-black/50 uppercase">
                        Featured on homepage: {featuredCount}/{MAX_FEATURED_GALLERY}
                      </p>
                    </div>

                    {galleryItems.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {[
                          { id: 'all', label: 'All' },
                          { id: 'featured', label: `Featured (${featuredCount})` },
                          ...galleryCategories.map((cat) => ({ id: cat, label: cat })),
                        ].map((filter) => {
                          const active = galleryFilter === filter.id;
                          return (
                            <button
                              key={filter.id}
                              type="button"
                              onClick={() => setGalleryFilter(filter.id)}
                              className={`text-[10px] tracking-widest uppercase py-2 px-3 border transition-colors ${
                                active
                                  ? 'bg-black text-white border-black'
                                  : 'border-black/15 text-black/60 hover:border-black hover:text-black'
                              }`}
                            >
                              {filter.label}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {galleryFilter === 'featured' && featuredCount > 1 && (
                      <p className="font-sans text-[10px] tracking-widest text-black/45 uppercase">
                        Use arrows on each card to set homepage display order
                      </p>
                    )}

                    {galleryItems.length > 0 && (
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border border-black/10 bg-white/30 px-4 py-3">
                        <label className="inline-flex items-center gap-3 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={allFilteredSelected}
                            onChange={toggleSelectAllGallery}
                            className="size-4 accent-black"
                          />
                          <span className="font-sans text-[10px] tracking-widest text-black/70 uppercase">
                            {allFilteredSelected ? 'Deselect visible' : 'Select visible'}
                            {selectedGalleryIds.length > 0
                              ? ` · ${selectedGalleryIds.length} selected`
                              : ''}
                          </span>
                        </label>

                        <button
                          type="button"
                          onClick={handleBulkDeleteGallery}
                          disabled={selectedGalleryIds.length === 0 || galleryBulkDeleting}
                          className="inline-flex items-center justify-center gap-2 text-[10px] tracking-widest uppercase py-2 px-4 border border-red-900/40 text-red-950 hover:bg-red-900 hover:text-white transition-all disabled:opacity-40 disabled:pointer-events-none"
                        >
                          <Trash2 size={12} />
                          {galleryBulkDeleting
                            ? 'Removing...'
                            : selectedGalleryIds.length > 0
                              ? `Delete selected (${selectedGalleryIds.length})`
                              : 'Delete selected'}
                        </button>
                      </div>
                    )}
                  </div>

                  {galleryItems.length === 0 ? (
                    <p className="text-sm font-light text-black/40">No gallery photos uploaded yet.</p>
                  ) : filteredGalleryItems.length === 0 ? (
                    <p className="text-sm font-light text-black/40">
                      No photos match this filter.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredGalleryItems.map((item) => {
                        const isSelected = selectedGalleryIds.includes(item.id);
                        const featuredIndex = item.featured
                          ? featuredGalleryItems.findIndex((f) => f.id === item.id)
                          : -1;
                        return (
                        <div
                          key={item.id}
                          className={`border p-4 bg-white/20 flex flex-col justify-between space-y-4 ${
                            isSelected
                              ? 'border-black ring-1 ring-black/20'
                              : item.featured
                                ? 'border-black'
                                : 'border-black/10'
                          }`}
                        >
                          <div className="relative aspect-video w-full overflow-hidden bg-black border border-black/10">
                            <img
                              src={item.url}
                              alt={item.title || item.category || 'Gallery photo'}
                              className="w-full h-full object-cover"
                            />
                            <label className="absolute top-2 left-2 z-10 flex items-center justify-center size-7 bg-white/95 border border-black/15 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleGallerySelection(item.id)}
                                className="size-3.5 accent-black"
                                aria-label={`Select ${item.title || item.category}`}
                              />
                            </label>
                            <span className="absolute top-2 left-11 bg-black text-white text-[8px] tracking-widest py-1 px-2 uppercase">
                              {item.category}
                            </span>
                            {item.featured && (
                              <span className="absolute top-2 right-2 flex items-center gap-1 bg-white text-black text-[8px] tracking-widest py-1 px-2 uppercase">
                                <Star size={10} className="fill-black" />
                                Featured
                                {featuredIndex >= 0 ? ` · ${String(featuredIndex + 1).padStart(2, '0')}` : ''}
                              </span>
                            )}
                          </div>

                          <div className="space-y-1">
                            <h4 className="font-serif text-sm font-semibold uppercase">
                              {item.title || 'Untitled'}
                            </h4>
                            <p className="text-[10px] tracking-wide text-black/60 uppercase">{item.category}</p>
                          </div>

                          {item.featured && featuredCount > 1 && (
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() => handleMoveFeaturedGallery(item.id, -1)}
                                disabled={featuredIndex <= 0}
                                className="flex items-center justify-center gap-1 text-[10px] tracking-widest uppercase py-2 border border-black/20 hover:border-black disabled:opacity-30 disabled:pointer-events-none transition-colors"
                                aria-label="Move featured photo earlier"
                              >
                                <ChevronUp size={12} />
                                Earlier
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMoveFeaturedGallery(item.id, 1)}
                                disabled={featuredIndex < 0 || featuredIndex >= featuredCount - 1}
                                className="flex items-center justify-center gap-1 text-[10px] tracking-widest uppercase py-2 border border-black/20 hover:border-black disabled:opacity-30 disabled:pointer-events-none transition-colors"
                                aria-label="Move featured photo later"
                              >
                                Later
                                <ChevronDown size={12} />
                              </button>
                            </div>
                          )}

                          <button
                            onClick={() => handleToggleGalleryFeatured(item)}
                            disabled={!item.featured && featuredCount >= MAX_FEATURED_GALLERY}
                            className={`w-full flex items-center justify-center gap-2 text-[10px] tracking-widest py-2 border transition-all uppercase ${
                              item.featured
                                ? 'bg-black text-white border-black hover:bg-transparent hover:text-black'
                                : featuredCount >= MAX_FEATURED_GALLERY
                                  ? 'border-black/10 text-black/30 cursor-not-allowed'
                                  : 'border-black/20 hover:border-black text-black/70'
                            }`}
                          >
                            <Star size={12} className={item.featured ? 'fill-white' : ''} />
                            {item.featured ? 'Remove from Homepage' : 'Feature on Homepage'}
                          </button>

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => handleEditGalleryClick(item)}
                              className="text-center border border-black/20 hover:border-black text-xs tracking-widest py-2 transition-colors uppercase"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteGallery(item.id)}
                              className="flex items-center justify-center space-x-2 text-xs tracking-widest border border-red-900/30 text-red-950 hover:bg-red-900 hover:text-white py-2 transition-all uppercase"
                            >
                              <Trash2 size={12} />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB: INQUIRIES LOG */}
            {activeTab === 'inquiries' && (
              <div className="space-y-6">
                <h3 className="font-serif text-xl font-bold uppercase tracking-wider">Client Inquiry Logs ({messages.length})</h3>
                {messages.length === 0 ? (
                  <p className="text-sm font-light text-black/40">No inquiries logged in the system.</p>
                ) : (
                  <div className="border border-black/10 overflow-hidden bg-white/20">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-black/5 border-b border-black/10">
                          <th className="p-4 font-sans text-[10px] tracking-wider uppercase text-black/60">Date</th>
                          <th className="p-4 font-sans text-[10px] tracking-wider uppercase text-black/60">Contact details</th>
                          <th className="p-4 font-sans text-[10px] tracking-wider uppercase text-black/60">Interest Area</th>
                          <th className="p-4 font-sans text-[10px] tracking-wider uppercase text-black/60 text-right">Operations</th>
                        </tr>
                      </thead>
                      <tbody>
                        {messages.map((msg) => (
                          <tr key={msg.id} className="border-b border-black/5 hover:bg-black/2.5 transition-colors">
                            <td className="p-4 font-sans text-xs text-black/80 font-light">
                              {new Date(msg.date).toLocaleDateString()}
                            </td>
                            <td className="p-4 font-sans text-xs">
                              <span className="block font-semibold">{msg.name}</span>
                              <span className="block text-black/60 text-[10px]">{msg.email} • {msg.phone || 'No phone'}</span>
                            </td>
                            <td className="p-4 font-sans text-xs font-medium text-black/80">
                              {msg.event}
                            </td>
                            <td className="p-4 text-right space-x-3">
                              <button
                                onClick={() => setActiveMessage(msg)}
                                className="inline-flex items-center space-x-1 text-[10px] tracking-widest uppercase hover:underline text-black/75"
                              >
                                <Eye size={12} />
                                <span>Read</span>
                              </button>
                              <button
                                onClick={() => handleDeleteMessage(msg.id)}
                                className="inline-flex items-center space-x-1 text-[10px] tracking-widest uppercase hover:underline text-red-900"
                              >
                                <Trash2 size={12} />
                                <span>Archive</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

          </div>
        )}
      </main>

      {/* Message Reader Modal Popup */}
      {activeMessage && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fade-in"
          onClick={() => setActiveMessage(null)}
        >
          <div 
            className="bg-white border border-black/10 shadow-2xl p-8 sm:p-10 w-full max-w-lg space-y-6 text-black relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setActiveMessage(null)}
              className="absolute top-6 right-6 p-1 text-black/60 hover:text-black transition-colors"
            >
              <XCircle size={20} />
            </button>

            <div className="space-y-1">
              <span className="block font-sans text-[9px] tracking-[0.3em] text-black/50 uppercase">INQUIRY DETAIL</span>
              <h3 className="font-serif text-2xl font-bold uppercase tracking-widest">{activeMessage.name}</h3>
              <p className="text-[10px] tracking-wide text-black/50">{new Date(activeMessage.date).toLocaleString()}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-b border-black/10 py-4 font-sans text-xs">
              <div>
                <span className="block text-black/50 text-[9px] tracking-wider uppercase mb-1">Email Address</span>
                <a href={`mailto:${activeMessage.email}`} className="hover:underline font-semibold">{activeMessage.email}</a>
              </div>
              <div>
                <span className="block text-black/50 text-[9px] tracking-wider uppercase mb-1">Phone Line</span>
                <span className="font-semibold">{activeMessage.phone || 'Not Provided'}</span>
              </div>
              <div className="col-span-2 pt-2">
                <span className="block text-black/50 text-[9px] tracking-wider uppercase mb-1">Category Selected</span>
                <span className="font-serif italic font-medium text-sm text-black">{activeMessage.event}</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-black/50 font-sans text-[9px] tracking-wider uppercase">Vision & Notes</span>
              <p className="font-sans text-sm text-black/85 leading-relaxed bg-black/2.5 p-4 border border-black/5 font-light whitespace-pre-line">
                {activeMessage.message}
              </p>
            </div>

            <div className="flex gap-4">
              <a
                href={`mailto:${activeMessage.email}?subject=Inquiry Response: SwK Event Planner`}
                className="flex-1 text-center bg-black text-white hover:bg-neutral-900 border border-black hover:bg-transparent hover:text-black py-3 px-6 text-xs tracking-widest uppercase transition-all font-semibold"
              >
                Draft Response Email
              </a>
              <button
                onClick={() => handleDeleteMessage(activeMessage.id)}
                className="bg-transparent border border-red-900/30 text-red-950 hover:bg-red-900 hover:text-white py-3 px-6 text-xs tracking-widest uppercase transition-all"
              >
                Archive
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
