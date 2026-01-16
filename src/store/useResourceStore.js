import { defineStore } from 'pinia'
import {
  createResourceAPI,
  fetchResourcesByLessonAPI,
  updateResourceAPI,
  deleteResourceAPI,
  downloadResourceAPI
} from '../api/resource'

export const useResourceStore = defineStore('resource', {
  state: () => ({
    resources: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchResourcesByLesson(lessonID) {
      this.loading = true
      try {
        const res = await fetchResourcesByLessonAPI(lessonID)
        this.resources = res.data
        this.error = null
      } catch (err) {
        this.error = err.response?.data?.message || err.message
      } finally {
        this.loading = false
      }
    },

    async fetchAllResourcesByCourse(lessons) {
      this.resources = []
      this.loading = true
      try {
        const allResources = []
        for (const lesson of lessons) {
          const res = await fetchResourcesByLessonAPI(lesson.lessonID)
          lesson.resources = res.data
          allResources.push(...res.data)
        }
        this.resources = allResources
        this.error = null
      } catch (err) {
        this.error = err.response?.data?.message || err.message
      } finally {
        this.loading = false
      }
    },

    async createResource(formData) {
      try {
        const res = await createResourceAPI(formData)
        this.resources.push(res.data)
      } catch (err) {
        console.error('Create resource failed:', err)
      }
    },


    async updateResource(resourceID, data) {
      try {
        let payload;
        if (data.file) {
          payload = new FormData();
          payload.append('title', data.title);
          payload.append('description', data.description);
          payload.append('type', data.type);
          payload.append('userID', data.userID);
          payload.append('lessonID', data.lessonID);
          payload.append('file', data.file);
        } else {
          payload = data;
        }
        const res = await updateResourceAPI(resourceID, payload);
        // Update the resource in the state
        const index = this.resources.findIndex(r => r.resourceID === resourceID);
        if (index !== -1) {
          const newUrl = res?.url || (data.file ? `/upload/resources/${data.file.name}` : data.url || this.resources[index].url);
          this.resources[index] = {
            ...this.resources[index],
            ...data,
            url: newUrl
          };
        }
        return res; // This is the full Axios response
      } catch (err) {
        console.error('Update resource failed:', err);
        return undefined;
      }
    },


    async deleteResource(resourceID) {
      try {
        await deleteResourceAPI(resourceID)
        this.resources = this.resources.filter(r => r.resourceID !== resourceID)
      } catch (err) {
        console.error('Delete resource failed:', err)
      }
    },

    async downloadResource(filename) {
      try {
        const res = await downloadResourceAPI(filename)
        const url = window.URL.createObjectURL(new Blob([res.data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', filename)
        document.body.appendChild(link)
        link.click()
      } catch (err) {
        console.error('Download failed:', err)
      }
    }
  }
})