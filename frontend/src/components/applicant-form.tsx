"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Applicant } from "@/lib/types"

const formSchema = z.object({
  firstName: z.string().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().min(1, "กรุณากรอกนามสกุล"),
  showPhysical: z.boolean(),
  showTheory: z.boolean(),
  showPractical: z.boolean(),
  physicalTest: z.object({
    colorBlindness: z.boolean(),
    longSightedness: z.boolean(),
    astigmatism: z.boolean(),
    response: z.boolean(),
  }),
  theoryTest: z.object({
    trafficSigns: z.number().min(0).max(50),
    roadLines: z.number().min(0).max(50),
    givingWay: z.number().min(0).max(50),
  }),
  practicalTest: z.enum(["pass", "fail"]),
})

type ApplicantFormProps = {
  applicant?: Applicant | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export function ApplicantForm({ applicant, isOpen, onClose, onSubmit }: ApplicantFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: applicant ? {
      firstName: applicant.firstName,
      lastName: applicant.lastName,
      showPhysical: applicant.physicalTest.colorBlindness || applicant.physicalTest.longSightedness || applicant.physicalTest.astigmatism || applicant.physicalTest.response,
      showTheory: applicant.theoryTest.trafficSigns > 0 || applicant.theoryTest.roadLines > 0 || applicant.theoryTest.givingWay > 0,
      showPractical: applicant.practicalTest !== null,
      physicalTest: {
        colorBlindness: applicant.physicalTest.colorBlindness,
        longSightedness: applicant.physicalTest.longSightedness,
        astigmatism: applicant.physicalTest.astigmatism,
        response: applicant.physicalTest.response,
      },
      theoryTest: {
        trafficSigns: applicant.theoryTest.trafficSigns,
        roadLines: applicant.theoryTest.roadLines,
        givingWay: applicant.theoryTest.givingWay,
      },
      practicalTest: applicant.practicalTest || "pass",
    } : {
      firstName: "",
      lastName: "",
      showPhysical: false,
      showTheory: false,
      showPractical: false,
      physicalTest: {
        colorBlindness: false,
        longSightedness: false,
        astigmatism: false,
        response: false,
      },
      theoryTest: {
        trafficSigns: 0,
        roadLines: 0,
        givingWay: 0,
      },
      practicalTest: "pass",
    },
  })

  const { showPhysical, showTheory, showPractical } = form.watch()

  React.useEffect(() => {
    if (isOpen) {
      if (applicant) {
        form.reset({
          firstName: applicant.firstName,
          lastName: applicant.lastName,
          showPhysical: applicant.physicalTest.status === "DONE" || applicant.physicalTest.colorBlindness || applicant.physicalTest.longSightedness || applicant.physicalTest.astigmatism || applicant.physicalTest.response,
          showTheory: applicant.theoryTest.status === "DONE" || applicant.theoryTest.trafficSigns > 0 || applicant.theoryTest.roadLines > 0 || applicant.theoryTest.givingWay > 0,
          showPractical: applicant.practicalTest !== null,
          physicalTest: {
            colorBlindness: applicant.physicalTest.colorBlindness,
            longSightedness: applicant.physicalTest.longSightedness,
            astigmatism: applicant.physicalTest.astigmatism,
            response: applicant.physicalTest.response,
          },
          theoryTest: {
            trafficSigns: applicant.theoryTest.trafficSigns,
            roadLines: applicant.theoryTest.roadLines,
            givingWay: applicant.theoryTest.givingWay,
          },
          practicalTest: applicant.practicalTest || "pass",
        });
      } else {
        form.reset({
          firstName: "",
          lastName: "",
          showPhysical: false,
          showTheory: false,
          showPractical: false,
          physicalTest: {
            colorBlindness: false,
            longSightedness: false,
            astigmatism: false,
            response: false,
          },
          theoryTest: {
            trafficSigns: 0,
            roadLines: 0,
            givingWay: 0,
          },
          practicalTest: "pass",
        });
      }
    }
  }, [applicant, isOpen, form]);

  function onFormSubmit(values: z.infer<typeof formSchema>) {
    onSubmit({
      firstName: values.firstName,
      lastName: values.lastName,
      physicalTest: values.showPhysical ? values.physicalTest : null,
      theoryTest: values.showTheory ? values.theoryTest : null,
      practicalTest: values.showPractical ? values.practicalTest : null,
    })
    form.reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{applicant ? "แก้ไขข้อมูลผู้เข้าสอบ" : "เพิ่มผู้เข้าสอบใหม่"}</DialogTitle>
          <DialogDescription className="sr-only">
            รายละเอียดข้อมูลและคะแนนการทดสอบใบอนุญาตขับขี่ของผู้เข้าสอบ
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ชื่อ</FormLabel>
                    <FormControl>
                      <Input placeholder="ชื่อ" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>นามสกุล</FormLabel>
                    <FormControl>
                      <Input placeholder="นามสกุล" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-6">
              {/* Physical Test Section */}
              <div className="space-y-3">
                <FormField
                  control={form.control}
                  name="showPhysical"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel className="font-semibold cursor-pointer">การทดสอบร่างกาย</FormLabel>
                    </FormItem>
                  )}
                />
                
                {showPhysical && (
                  <div className="ml-6 space-y-3 pl-4 border-l-2 border-muted animate-in fade-in slide-in-from-left-2 duration-200">
                    <FormField
                      control={form.control}
                      name="physicalTest.colorBlindness"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer">ทดสอบตาบอดสี</FormLabel>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="physicalTest.longSightedness"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer">ทดสอบสายตายาว</FormLabel>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="physicalTest.astigmatism"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer">ทดสอบสายตาเอียง</FormLabel>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="physicalTest.response"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer">ทดสอบการตอบสนองของร่างกาย</FormLabel>
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </div>

              {/* Theory Test Section */}
              <div className="space-y-3">
                <FormField
                  control={form.control}
                  name="showTheory"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel className="font-semibold cursor-pointer">การทดสอบภาคทฤษฎี</FormLabel>
                    </FormItem>
                  )}
                />

                {showTheory && (
                  <div className="ml-6 space-y-4 pl-4 border-l-2 border-muted animate-in fade-in slide-in-from-left-2 duration-200">
                    <FormField
                      control={form.control}
                      name="theoryTest.trafficSigns"
                      render={({ field }) => (
                        <FormItem className="flex items-center space-x-4 space-y-0">
                          <FormLabel className="w-24 shrink-0 font-normal">ป้ายจราจร</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              className="w-24"
                              {...field} 
                              onChange={(e) => field.onChange(e.target.valueAsNumber || 0)} 
                            />
                          </FormControl>
                          <span className="text-xs text-muted-foreground">/ 50 คะแนน</span>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="theoryTest.roadLines"
                      render={({ field }) => (
                        <FormItem className="flex items-center space-x-4 space-y-0">
                          <FormLabel className="w-24 shrink-0 font-normal">เส้นจราจร</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              className="w-24"
                              {...field} 
                              onChange={(e) => field.onChange(e.target.valueAsNumber || 0)} 
                            />
                          </FormControl>
                          <span className="text-xs text-muted-foreground">/ 50 คะแนน</span>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="theoryTest.givingWay"
                      render={({ field }) => (
                        <FormItem className="flex items-center space-x-4 space-y-0">
                          <FormLabel className="w-24 shrink-0 font-normal">การให้ทาง</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              className="w-24"
                              {...field} 
                              onChange={(e) => field.onChange(e.target.valueAsNumber || 0)} 
                            />
                          </FormControl>
                          <span className="text-xs text-muted-foreground">/ 50 คะแนน</span>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </div>

              {/* Practical Test Section */}
              <div className="space-y-3">
                <FormField
                  control={form.control}
                  name="showPractical"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel className="font-semibold cursor-pointer">การทดสอบภาคปฏิบัติ</FormLabel>
                    </FormItem>
                  )}
                />

                {showPractical && (
                  <div className="ml-6 pl-4 border-l-2 border-muted animate-in fade-in slide-in-from-left-2 duration-200">
                    <FormField
                      control={form.control}
                      name="practicalTest"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex flex-row space-x-6"
                            >
                              <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="pass" />
                                </FormControl>
                                <FormLabel className="font-normal cursor-pointer">
                                  ผ่าน
                                </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="fail" />
                                </FormControl>
                                <FormLabel className="font-normal cursor-pointer">
                                  ไม่ผ่าน
                                </FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>ยกเลิก</Button>
              <Button type="submit">บันทึกข้อมูล</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
