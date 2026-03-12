from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import broker_user,insurance_user,insurance_data

@api_view(['POST'])
def user_login(request):
        userEmail = request.data.get("email")
        password = request.data.get("password")
        print(userEmail,password)
        try:
            user_data = broker_user.objects.get(email=userEmail)
        except Exception as e:
              return Response(f"user not found",status=400)
        return Response({"message":"Login Successfull",
                     'email':user_data.email,
                     "name":user_data.name
                     })

@api_view(['POST'])
def register_broker(request):
      userName = request.data.get("name")
      userEmail = request.data.get('email')
      password = request.data.get("password")

      if broker_user.objects.filter(email=userEmail).exists():
            return Response(f"User Already Exist",status=400)
      
      try:
            user = broker_user.objects.create(
                  email = userEmail,
                  name=userName,
                  password=password
            )

            user.save()
      except Exception as e:
            return Response(f"{e}",status=400)
      
      return Response({"message":"User Registered Successfully"},status=201)

@api_view(['POST'])
def insurance_login(request):
        userEmail = request.data.get("email")
        password = request.data.get("password")
        print(userEmail,password)
        try:
            user_data = insurance_user.objects.get(email=userEmail)
        except Exception as e:
              return Response(f"user not found",status=400)
        return Response({"message":"Login Successfull",
                     'email':user_data.email,
                     "name":user_data.name
                     })
        
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import insurance_details

@api_view(['POST'])
def insurance_register(request):
    insurername = request.data.get("name")
    address = request.data.get("address")
    locationwithincode = request.data.get("locationwithoincode")
    business = request.data.get("business")
    occupany = request.data.get("occupany")
    expiringinsurerandpolicynumber = request.data.get("expiringinsurerandpolicynumber")
    claimstatus = request.data.get("claimstatus")
    policyperiod = request.data.get("policyperiod")
    sumunsured = request.data.get("sumunsured")

    try:
        insurer = insurance_details.objects.create(
            name=insurername,
            address=address,
            locationwithincode=locationwithincode,
            business=business,
            occupany=occupany,
            expiringinsurerandpolicynumber=expiringinsurerandpolicynumber,
            claimstatus=claimstatus,
            policyperiod=policyperiod,
            sumunsured=sumunsured
        )

        insurer.save()

    except Exception as e:
        return Response({"error": str(e)}, status=400)

    return Response({"message": "Insurance Registered Successfully"}, status=201)
      


@api_view(['GET'])
def insurance_list(request):
    insurers = insurance_details.objects.all()

    data = []
    for insurer in insurers:
        data.append({
            "id": insurer.id,
            "name": insurer.name,
            "address": insurer.address,
            "locationwithincode": insurer.locationwithincode,
            "business": insurer.business,
            "occupany": insurer.occupany,
            "expiringinsurerandpolicynumber": insurer.expiringinsurerandpolicynumber,
            "claimstatus": insurer.claimstatus,
            "policyperiod": insurer.policyperiod,
            "sumunsured": insurer.sumunsured
        })

    return Response(data)

@api_view(['PUT'])
def update_claim_status(request, id):
    try:
        insurer = insurance_details.objects.get(id=id)
        status = request.data.get("claimstatus")

        insurer.claimstatus = status
        insurer.save()

        return Response({"message": "Claim Status Updated"})

    except insurance_details.DoesNotExist:
        return Response({"error": "Insurance not found"}, status=404)
@api_view(['GET'])
def insurance_list(request):
      companies.insurance_details.objects.values('id','name')
      return response(companies)

@api_view(['POST'])
def insurancedata(request):
    name = request.data.get("name")
    address = request.data.get("address")
    extra_data = request.data.get("extra_data") 

    insurer = insurance_data.objects.create(
        name=name,
        address=address,
        extra_data=extra_data
    )

    return Response({"message":"Data stored successfully"})


@api_view(['GET'])
def get_insurance_data(request):
    data = insurance_data.objects.all().values()
    return Response(data)