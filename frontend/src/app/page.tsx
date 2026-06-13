"use client"

import * as React from "react"
import { Plus, Search, Pencil, Trash2, CheckCircle2, XCircle, Clock, Calendar as CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { th } from "date-fns/locale"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Applicant } from "@/lib/types"
import { getFinalStatus, calculatePhysicalStatus, calculateTheoryStatus, cn } from "@/lib/utils"
import { ApplicantForm } from "@/components/applicant-form"
import { api } from "@/lib/api"

export default function HomePage() {
  const [applicants, setApplicants] = React.useState<Applicant[]>([])
  const [totalPages, setTotalPages] = React.useState(1)
  const [totalItems, setTotalItems] = React.useState(0)
  const [dailyStats, setDailyStats] = React.useState({ passed: 0, failed: 0, pending: 0, date: "" })
  const [hasMounted, setHasMounted] = React.useState(false)

  const [search, setSearch] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState("all")
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [isFormOpen, setIsFormOpen] = React.useState(false)
  const [editingApplicant, setEditingApplicant] = React.useState<Applicant | null>(null)
  
  // Pagination state
  const [currentPage, setCurrentPage] = React.useState(1)
  const [itemsPerPage, setItemsPerPage] = React.useState("5")

  const selectedDateStr = React.useMemo(() => {
    return date ? format(date, "yyyy-MM-dd") : ""
  }, [date])

  const fetchApplicants = React.useCallback(async () => {
    const { data, error } = await api.api.applicants.get({
      $query: {
        page: currentPage,
        limit: parseInt(itemsPerPage),
        search,
        date: selectedDateStr,
        status: statusFilter,
      }
    });

    if (error) {
      console.error(error);
      return;
    }

    if (data) {
      setApplicants(data.data as Applicant[]);
      setTotalPages(data.totalPages);
      setTotalItems(data.total);
    }
  }, [currentPage, itemsPerPage, search, selectedDateStr, statusFilter]);

  const fetchDailyStats = React.useCallback(async () => {
    if (!selectedDateStr) return;

    const { data, error } = await api.api.stats.daily.get({
      $query: {
        date: selectedDateStr,
      }
    });

    if (error) {
      console.error(error);
      return;
    }

    if (data) {
      setDailyStats({
        passed: data.passed,
        failed: data.failed,
        pending: data.pending,
        date: data.date,
      });
    }
  }, [selectedDateStr]);

  // Load initial data and refresh when filters change
  React.useEffect(() => {
    let active = true;
    async function loadData() {
      await fetchApplicants();
      await fetchDailyStats();
      if (active) {
        setHasMounted(true);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, [fetchApplicants, fetchDailyStats]);

  // Handlers that reset page on filter change
  const handleSearchChange = (val: string) => {
    setSearch(val)
    setCurrentPage(1)
  }

  const handleDateChange = (val: Date | undefined) => {
    setDate(val)
    setCurrentPage(1)
  }

  const handleStatusFilterChange = (val: string) => {
    setStatusFilter(val)
    setCurrentPage(1)
  }

  const handleItemsPerPageChange = (val: string) => {
    setItemsPerPage(val)
    setCurrentPage(1)
  }

  const paginatedApplicants = applicants;

  const handleAdd = () => {
    setEditingApplicant(null)
    setIsFormOpen(true)
  }

  const handleEdit = (applicant: Applicant) => {
    setEditingApplicant(applicant)
    setIsFormOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm("ยืนยันการลบข้อมูล?")) {
      const { error } = await api.api.applicants[id].delete();
      if (error) {
        alert("เกิดข้อผิดพลาดในการลบข้อมูล");
        return;
      }
      fetchApplicants();
      fetchDailyStats();
    }
  }

  const handleFormSubmit = async (data: any) => {
    if (editingApplicant) {
      const { error } = await api.api.applicants[editingApplicant.id].patch(data);
      if (error) {
        alert("เกิดข้อผิดพลาดในการแก้ไขข้อมูล");
        return;
      }
    } else {
      const { error } = await api.api.applicants.post(data);
      if (error) {
        alert("เกิดข้อผิดพลาดในการเพิ่มข้อมูล");
        return;
      }
    }
    fetchApplicants();
    fetchDailyStats();
  }

  const formatDate = (isoString: string) => {
    const d = new Date(isoString)
    return d.toLocaleDateString('th-TH', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!hasMounted) {
    return <div className="container mx-auto py-10 px-4">กำลังโหลด...</div>
  }

  return (
    <div className="container mx-auto py-10 space-y-8 px-4">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">ระบบทดสอบใบอนุญาตขับขี่</h1>
          <p className="text-muted-foreground">จัดการข้อมูลผู้เข้าสอบและรายงานผลการทดสอบรายวัน</p>
        </div>
        <Button onClick={handleAdd} className="w-full md:w-auto">
          <Plus className="mr-2 h-4 w-4" /> เพิ่มผู้เข้าสอบ
        </Button>
      </header>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">รายงานผลประจำวันที่:</h2>
          </div>
          
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-[240px] justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP", { locale: th }) : <span>เลือกวันที่</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={handleDateChange}
                locale={th}
              />
            </PopoverContent>
          </Popover>
        </div>
        
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-green-50/50 border-green-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">ผ่านการทดสอบ (รายวัน)</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-700">{dailyStats.passed}</div>
            </CardContent>
          </Card>
          <Card className="bg-red-50/50 border-red-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">ไม่ผ่านการทดสอบ (รายวัน)</CardTitle>
              <XCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-700">{dailyStats.failed}</div>
            </CardContent>
          </Card>
          <Card className="bg-amber-50/50 border-amber-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">รอพิจารณา (รายวัน)</CardTitle>
              <Clock className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-700">{dailyStats.pending}</div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle>รายชื่อผู้เข้าสอบทั้งหมด</CardTitle>
              <CardDescription>แสดงข้อมูลและผลการทดสอบในแต่ละขั้นตอน</CardDescription>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
              <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="สถานะทั้งหมด" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">สถานะทั้งหมด</SelectItem>
                  <SelectItem value="ผ่านการทดสอบ">ผ่านการทดสอบ</SelectItem>
                  <SelectItem value="ไม่ผ่านการทดสอบ">ไม่ผ่านการทดสอบ</SelectItem>
                  <SelectItem value="รอพิจารณา">รอพิจารณา</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative w-full md:w-72">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="ค้นหาชื่อ-นามสกุล..."
                  className="pl-8"
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="rounded-md border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>วันที่บันทึก</TableHead>
                    <TableHead>ชื่อ-นามสกุล</TableHead>
                    <TableHead className="hidden lg:table-cell">ร่างกาย</TableHead>
                    <TableHead className="hidden lg:table-cell">ทฤษฎี</TableHead>
                    <TableHead className="hidden lg:table-cell">ปฏิบัติ</TableHead>
                    <TableHead>สถานะ</TableHead>
                    <TableHead className="text-right">จัดการ</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedApplicants.length > 0 ? (
                    paginatedApplicants.map((applicant) => {
                      const status = getFinalStatus(applicant)
                      const physicalStatus = calculatePhysicalStatus(applicant)
                      const theoryStatus = calculateTheoryStatus(applicant)
                      
                      return (
                        <TableRow key={applicant.id}>
                          <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                            {formatDate(applicant.updatedAt)}
                          </TableCell>
                          <TableCell className="font-medium whitespace-nowrap">
                            {applicant.firstName} {applicant.lastName}
                          </TableCell>
                          <TableCell className="hidden lg:table-cell">
                            {physicalStatus === "pending" ? "-" : `${[
                              applicant.physicalTest.colorBlindness,
                              applicant.physicalTest.longSightedness,
                              applicant.physicalTest.astigmatism,
                              applicant.physicalTest.response
                            ].filter(Boolean).length}/4`}
                          </TableCell>
                          <TableCell className="hidden lg:table-cell">
                            {theoryStatus === "pending" ? "-" : `${applicant.theoryTest.trafficSigns + applicant.theoryTest.roadLines + applicant.theoryTest.givingWay}/150`}
                          </TableCell>
                          <TableCell className="hidden lg:table-cell">
                            {applicant.practicalTest === "pass" ? "ผ่าน" : applicant.practicalTest === "fail" ? "ไม่ผ่าน" : "-"}
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant="secondary"
                              className={cn(
                                status === "ผ่านการทดสอบ" && "bg-green-100 text-green-700 hover:bg-green-100",
                                status === "ไม่ผ่านการทดสอบ" && "bg-red-100 text-red-700 hover:bg-red-100",
                                status === "รอพิจารณา" && "bg-amber-100 text-amber-700 hover:bg-amber-100"
                              )}
                            >
                              {status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="icon" onClick={() => handleEdit(applicant)}>
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => handleDelete(applicant.id)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} className="h-24 text-center">
                        ไม่พบข้อมูลผู้เข้าสอบ
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Controls */}
            {totalItems > 0 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
                <div className="flex items-center gap-4">
                  <div className="text-sm text-muted-foreground">
                    หน้า {currentPage} จาก {totalPages || 1} (ทั้งหมด {totalItems} รายการ)
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground whitespace-nowrap">แสดง:</span>
                    <Select value={itemsPerPage} onValueChange={handleItemsPerPageChange}>
                      <SelectTrigger className="w-20 h-8">
                        <SelectValue placeholder="5" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5</SelectItem>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="20">20</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1 || totalPages === 0}
                  >
                    ก่อนหน้า
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages || totalPages === 0}
                  >
                    ถัดไป
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <ApplicantForm
        key={editingApplicant?.id || "new"}
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        applicant={editingApplicant}
        onSubmit={handleFormSubmit}
      />
    </div>
  )
}
