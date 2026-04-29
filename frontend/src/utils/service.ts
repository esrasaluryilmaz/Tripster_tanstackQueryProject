import { useMutation, useQuery } from "@tanstack/react-query";
import type {
  CreatePlaceResponse,
  FilterParams,
  HotelFormValues,
  Place,
} from "../types";
import api from "./api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

/*
 *useQuery hookuna api isteginin ismini ve api istegi atan fonksiyonu verir.
 *useQuery bizim icin api istegini atar ve gelen cevaba gore state'leri gunceller.
 * bizim icin isLoading , error, data state'lerini gunceller ve tutar
 * Gereksiz kod tekrarinin onune geceriz.
 * otomatik olarak cache islemi uygular
 * Hata durumunda 3 kez extra deneme yapilir.
 * Anlik sunucu hatalarinin onune geceriz.
 *
 * birden fazla componentta ayni veriye ihtiyaciniz varsa state managment kutuphanesine gerek duymadan butun componentlerde useQuery hookunu kullanabilirsiniz.
 */

export const usePlaces = (params?: FilterParams) =>
  useQuery<Place[]>({
    //api  isteginin ismini ve bagimliliklarini veriyoruz
    queryKey: ["places", params],
    //Then bolumunden return edilen veri useQuery tarafindan saklanir (data)
    queryFn: () =>
      api.get("/places", { params }).then((res) => res.data.places),
    // hata durumunda deneme sayisi asagidaki gibi istegimize gore yazilabilir.
    retry: 3,
    //hata durumunda bekleme suresi
    retryDelay: 1000,
    //stale time: cachedeki verilerin "gecerli /taze" kalma suresi
    staleTime: 0,
    //cachedeki verilerin "gecersiz/ bayat olma / temizlenme suresi"
    gcTime: 3000000000000000,
  });

//id`ye gore bir veri donduren api istegi
export const usePlace = (id: string) =>
  useQuery<Place>({
    queryKey: ["place", id],
    queryFn: () => api.get(`/place/${id}`).then((res) => res.data.place),
  });

// id'ye göre bir veri silen api isteği
export const useDeletePlace = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationKey: ["remove"],
    mutationFn: (id: string) => api.delete(`/place/${id}`),
    onSuccess: () => {
      toast.success("Konaklama noktası başarıyla kaldırıldı");
      navigate("/");
    },
    onError: () => {
      toast.error("Bir hata oluştu");
    },
  });
};
// yeni bir konaklama noktası oluşturan api isteği
export const useCreatePlace = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationKey: ["create"],
    mutationFn: (values: HotelFormValues) =>
      api.post<CreatePlaceResponse>("/places", values),
    onSuccess: (res) => {
      toast.success("Konaklama noktası başarıyla oluşturuldu");
      navigate(`/place/${res.data.place.id}`); // detay sayfasına
    },
    onError: () => {
      toast.error("Bir hata oluştu");
    },
  });
};
